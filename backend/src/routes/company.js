import { Router } from "express";
import { OPEN_ROLES, FAQS } from "../../data/company.js";

const router = Router();

router.get("/careers", (_req, res) => {
  res.json({ count: OPEN_ROLES.length, roles: OPEN_ROLES });
});

router.get("/faq", (req, res) => {
  const category = typeof req.query.category === "string" ? req.query.category.trim() : "";
  const items = category
    ? FAQS.filter((f) => f.category.toLowerCase() === category.toLowerCase())
    : FAQS;
  res.json({ count: items.length, faqs: items });
});

export default router;
