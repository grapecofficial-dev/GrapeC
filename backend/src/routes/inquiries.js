import { Router } from "express";
import {
  appendRecord,
  readCollection,
  generateReferenceId,
  sanitizeText,
  isValidEmail,
} from "../lib/store.js";

const router = Router();
const COLLECTION = "inquiries.json";

router.post("/", async (req, res) => {
  try {
    const name = sanitizeText(req.body?.name, 120);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const phone = sanitizeText(req.body?.phone, 40);
    const service = sanitizeText(req.body?.service, 100);
    const plan = sanitizeText(req.body?.plan, 100);
    const subject = sanitizeText(req.body?.subject, 160);
    const message = sanitizeText(req.body?.message, 3000);
    const type = sanitizeText(req.body?.type, 40) || "project";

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
    console.error("[inquiries:POST]", err);
    res.status(500).json({ error: "Unable to save your request right now. Please try WhatsApp." });
  }
});

router.get("/status/:ticketId", async (req, res) => {
  try {
    const ticketId = sanitizeText(req.params.ticketId, 40).toUpperCase();
    if (!ticketId) {
      return res.status(400).json({ error: "Ticket ID is required." });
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
    console.error("[inquiries:status]", err);
    res.status(500).json({ error: "Unable to look up ticket status right now." });
  }
});

export default router;
