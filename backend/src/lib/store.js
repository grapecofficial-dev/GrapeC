import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = path.resolve(__dirname, "../../data");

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
  await ensureDir();
  const filePath = path.join(DATA_DIR, filename);
  const existing = await readCollection(filename);
  const updated = [record, ...existing];
  const tempPath = `${filePath}.${process.pid}.tmp`;
  await writeFile(tempPath, JSON.stringify(updated, null, 2), "utf8");
  await rename(tempPath, filePath);
  return record;
}

export function generateReferenceId(prefix = "GC") {
  const year = new Date().getFullYear().toString().slice(-2);
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${year}-${rand}`;
}

export function sanitizeText(value, maxLength = 2000) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
