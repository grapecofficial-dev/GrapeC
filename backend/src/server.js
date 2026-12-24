import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";

import servicesRouter from "./routes/services.js";
import companyRouter from "./routes/company.js";
import inquiriesRouter from "./routes/inquiries.js";
import careersRouter from "./routes/careers.js";
import { createRateLimiter } from "./lib/rateLimit.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const IS_PROD = process.env.NODE_ENV === "production";

// Parse comma-separated allowed origins (Cloudflare Pages + custom domain + local dev)
const rawOrigins = process.env.FRONTEND_ORIGIN || "http://localhost:3000";
const allowedOrigins = new Set(
  rawOrigins
    .split(",")
    .map((o) => o.trim().replace(/\/$/, ""))
    .filter(Boolean)
);
if (!IS_PROD) {
  allowedOrigins.add("http://localhost:3000");
  allowedOrigins.add("http://127.0.0.1:3000");
  allowedOrigins.add("http://localhost:3001");
}

// Accurate client IPs behind Render / Cloudflare reverse proxies
app.set("trust proxy", 1);
app.disable("x-powered-by");

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    hsts: IS_PROD ? { maxAge: 31536000, includeSubDomains: true, preload: true } : false,
  })
);

app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server / health probes with no Origin header
      if (!origin) return callback(null, true);
      const clean = origin.replace(/\/$/, "");
      if (allowedOrigins.has(clean)) return callback(null, true);
      return callback(null, false);
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    maxAge: 86400,
  })
);

// Global API rate limit
app.use(
  "/api",
  createRateLimiter({
    windowMs: 60 * 1000,
    max: 120,
    message: "Rate limit exceeded. Please try again in a minute.",
  })
);

app.use(express.json({ limit: "64kb", strict: true }));

// Catch malformed JSON safely without leaking stack traces
app.use((err, _req, res, next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON payload." });
  }
  next(err);
});

app.get("/", (_req, res) => {
  res.json({
    service: "GrapeC API",
    status: "ok",
    health: "/api/health",
    endpoints: ["/api/services", "/api/careers", "/api/faq"],
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "grapec-backend",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/services", servicesRouter);
app.use("/api", companyRouter);
app.use("/api/inquiries", inquiriesRouter);
app.use("/api/careers", careersRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

app.use((err, _req, res, _next) => {
  console.error("[server:error]", err?.message || err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`GrapeC API listening on port ${PORT} (${IS_PROD ? "production" : "development"})`);
});
