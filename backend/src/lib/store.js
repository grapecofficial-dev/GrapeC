import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = path.resolve(__dirname, "../../data");

// Serialize concurrent writes so simultaneous submissions never lose/corrupt records
let writeQueue = Promise.resolve();

async function ensureDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

export async function readCollection(filename) {
  await ensureDir();
  const filePath = path.join(DATA_DIR, filename);
  try {
    const raw = await readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

export async function appendRecord(filename, record) {
  const run = async () => {
    await ensureDir();
    const filePath = path.join(DATA_DIR, filename);
    const existing = await readCollection(filename);
    const updated = [record, ...existing];
    const tempPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
    await writeFile(tempPath, JSON.stringify(updated, null, 2), "utf8");
    await rename(tempPath, filePath);
    return record;
  };
  const next = writeQueue.then(run, run);
  writeQueue = next.catch(() => {});
  return next;
}

export function generateReferenceId(prefix = "GC") {
  const year = new Date().getFullYear().toString().slice(-2);
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${year}-${rand}`;
}

export function sanitizeText(value, maxLength = 2000) {
  if (typeof value !== "string") return "";
  // Strip null bytes & dangerous ASCII control characters (keep newlines/tabs for messages)
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email) {
  if (email.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isValidSafeUrl(value) {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isValidTicketId(ticketId) {
  return /^(GC|APP)-\d{2}-[A-F0-9]{6}$/.test(ticketId);
}
