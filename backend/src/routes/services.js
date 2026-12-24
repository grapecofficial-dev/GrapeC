import { Router } from "express";
import { SERVICES } from "../../data/services.js";

const router = Router();

router.get("/", (_req, res) => {
  const summaries = SERVICES.map((s) => ({
    slug: s.slug,
    number: s.number,
    shortTitle: s.shortTitle,
    title: s.title,
    subtitle: s.subtitle,
    startingPrice: s.startingPrice,
    timelineSummary: s.timelineSummary,
    image: s.image,
    capabilityCount: s.capabilities.length,
  }));
  res.json({ count: summaries.length, services: summaries });
});

router.get("/:slug", (req, res) => {
  const service = SERVICES.find((s) => s.slug === req.params.slug);
  if (!service) {
    return res.status(404).json({ error: "Service not found" });
  }
  res.json({ service });
});

export default router;
