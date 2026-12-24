import { Router } from "express";
import {
  appendRecord,
  generateReferenceId,
  sanitizeText,
  isValidEmail,
} from "../lib/store.js";

const router = Router();
const COLLECTION = "applications.json";

router.post("/apply", async (req, res) => {
  try {
    const fullName = sanitizeText(req.body?.fullName, 120);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const phone = sanitizeText(req.body?.phone, 40);
    const role = sanitizeText(req.body?.role, 120);
    const portfolioUrl = sanitizeText(req.body?.portfolioUrl, 300);
    const experience = sanitizeText(req.body?.experience, 80);
    const note = sanitizeText(req.body?.note, 2500);

    if (!fullName || fullName.length < 2) {
      return res.status(400).json({ error: "Please enter your full name." });
    }
    if (!email || !isValidEmail(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }
    if (!role) {
      return res.status(400).json({ error: "Please select the role you are applying for." });
    }
    if (portfolioUrl && !/^https?:\/\//i.test(portfolioUrl)) {
      return res.status(400).json({
        error: "Portfolio / LinkedIn / GitHub link must start with https:// or http://",
      });
    }

    const applicationId = generateReferenceId("APP");
    const now = new Date().toISOString();

    await appendRecord(COLLECTION, {
      applicationId,
      fullName,
      email,
      phone,
      role,
      portfolioUrl,
      experience: experience || "Not specified",
      note,
      status: "Under Review",
      createdAt: now,
    });

    res.status(201).json({
      success: true,
      applicationId,
      message: "Application received. Our team reviews every profile personally.",
    });
  } catch (err) {
    console.error("[careers:apply]", err);
    res.status(500).json({ error: "Unable to submit application right now." });
  }
});

export default router;
