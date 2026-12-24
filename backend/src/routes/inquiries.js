import { Router } from "express";
import {
  appendRecord,
  readCollection,
  generateReferenceId,
  sanitizeText,
  isValidEmail,
  isValidTicketId,
} from "../lib/store.js";
import { createRateLimiter } from "../lib/rateLimit.js";

const router = Router();
const COLLECTION = "inquiries.json";
const ALLOWED_TYPES = new Set(["project", "support"]);

const submitLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many submissions from your network. Please try again in 15 minutes or chat on WhatsApp.",
});

const lookupLimiter = createRateLimiter({
  windowMs: 5 * 60 * 1000,
  max: 30,
  message: "Too many ticket lookup attempts. Please wait a moment.",
});

router.post("/", submitLimiter, async (req, res) => {
  try {
    // Honeypot anti-bot check (real users leave hidden `website` empty)
    const honeypot = sanitizeText(req.body?.website, 100);
    if (honeypot) {
      return res.status(201).json({
        success: true,
        ticketId: generateReferenceId("GC"),
        status: "Received",
        createdAt: new Date().toISOString(),
        message: "Thank you for contacting GrapeC. Your request has been logged.",
      });
    }

    const name = sanitizeText(req.body?.name, 120);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const phone = sanitizeText(req.body?.phone, 40);
    const service = sanitizeText(req.body?.service, 100);
    const plan = sanitizeText(req.body?.plan, 100);
    const subject = sanitizeText(req.body?.subject, 160);
    const message = sanitizeText(req.body?.message, 3000);
    const rawType = sanitizeText(req.body?.type, 40).toLowerCase();
    const type = ALLOWED_TYPES.has(rawType) ? rawType : "project";

    if (!name || name.length < 2) {
      return res.status(400).json({ error: "Please enter your full name." });
    }
    if (!email || !isValidEmail(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }
    if (!message || message.length < 10) {
      return res.status(400).json({
        error: "Please include at least a brief description (10+ characters).",
      });
    }

    const ticketId = generateReferenceId("GC");
    const now = new Date().toISOString();

    const record = {
      ticketId,
      type,
      name,
      email,
      phone,
      service: service || "General Inquiry",
      plan: plan || "Not specified",
      subject: subject || `${service || "General"} inquiry from ${name}`,
      message,
      status: "Received",
      statusNote: "Our team has received your request and will reply shortly.",
      createdAt: now,
      updatedAt: now,
    };

    await appendRecord(COLLECTION, record);

    res.status(201).json({
      success: true,
      ticketId,
      status: record.status,
      createdAt: now,
      message: "Thank you for contacting GrapeC. Your request has been logged.",
    });
  } catch (err) {
    console.error("[inquiries:POST]", err?.message || err);
    res.status(500).json({ error: "Unable to save your request right now. Please try WhatsApp." });
  }
});

router.get("/status/:ticketId", lookupLimiter, async (req, res) => {
  try {
    const ticketId = sanitizeText(req.params.ticketId, 40).toUpperCase();
    if (!ticketId || !isValidTicketId(ticketId)) {
      return res.status(400).json({
        error: "Invalid ticket ID format. Example: GC-26-A1B2C3.",
      });
    }

    const items = await readCollection(COLLECTION);
    const match = items.find((item) => item.ticketId.toUpperCase() === ticketId);

    if (!match) {
      return res.status(404).json({
        error: `No ticket found matching "${ticketId}". Please check the ID and try again.`,
      });
    }

    // Return non-sensitive status fields only
    res.json({
      ticketId: match.ticketId,
      service: match.service,
      subject: match.subject,
      status: match.status,
      statusNote: match.statusNote,
      createdAt: match.createdAt,
      updatedAt: match.updatedAt,
    });
  } catch (err) {
    console.error("[inquiries:status]", err?.message || err);
    res.status(500).json({ error: "Unable to look up ticket status right now." });
  }
});

export default router;
