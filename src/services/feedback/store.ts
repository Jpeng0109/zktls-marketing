import { promises as fs } from "fs";
import path from "path";
import type { FeedbackEntry } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const LOG_FILE = path.join(DATA_DIR, "feedback-log.json");

async function ensureStore(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(LOG_FILE);
  } catch {
    await fs.writeFile(LOG_FILE, "[]", "utf-8");
  }
}

export async function readFeedbackLog(): Promise<FeedbackEntry[]> {
  await ensureStore();
  const raw = await fs.readFile(LOG_FILE, "utf-8");
  return JSON.parse(raw) as FeedbackEntry[];
}

export async function appendFeedbackEntry(
  entry: Omit<FeedbackEntry, "id" | "createdAt" | "updatedAt">
): Promise<FeedbackEntry> {
  const log = await readFeedbackLog();
  const now = new Date().toISOString();
  const newEntry: FeedbackEntry = {
    ...entry,
    id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: now,
    updatedAt: now,
  };
  log.push(newEntry);
  await fs.writeFile(LOG_FILE, JSON.stringify(log, null, 2), "utf-8");
  return newEntry;
}

export async function updateFeedbackReply(
  leadId: string,
  replied: boolean
): Promise<FeedbackEntry | null> {
  const log = await readFeedbackLog();
  const idx = [...log].reverse().findIndex((e) => e.leadId === leadId);
  if (idx === -1) return null;

  const realIdx = log.length - 1 - idx;
  log[realIdx] = {
    ...log[realIdx],
    replied,
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(LOG_FILE, JSON.stringify(log, null, 2), "utf-8");
  return log[realIdx];
}

export async function getLatestEntryForLead(leadId: string): Promise<FeedbackEntry | null> {
  const log = await readFeedbackLog();
  return [...log].reverse().find((e) => e.leadId === leadId) ?? null;
}
