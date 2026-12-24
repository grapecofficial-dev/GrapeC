import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";

import servicesRouter from "./routes/services.js";
import companyRouter from "./routes/company.js";
import inquiriesRouter from "./routes/inquiries.js";
import careersRouter from "./routes/careers.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:3000";

app.use(helmet());
app.use(
  cors({
    origin: [FRONTEND_ORIGIN, "http://127.0.0.1:3000"],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(express.json({ limit: "256kb" }));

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
  console.error("[server:error]", err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`GrapeC API listening on http://localhost:${PORT}`);
});
