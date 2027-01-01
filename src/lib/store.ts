import "server-only";
import { promises as fs } from "fs";
import path from "path";
import type { EventType } from "./catalog";

export type LeadEvent = {
  id: string;
  event: EventType;
  created_at: string;
  email?: string | null;
  bundle?: string | null;
  bike_brand?: string | null;
  source?: string | null;
  visitor_id?: string | null;
  path?: string | null;
  referrer?: string | null;
  user_agent?: string | null;
};

const DATA_FILE = path.join(process.cwd(), "data", "smoke-test-leads.json");
const TABLE = "smoke_test_events";

function supabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ""), key };
}

export function storageMode() {
  return {
    supabase: Boolean(supabaseConfig()),
    // Vercel's deployment filesystem is read-only, so the JSON file only works locally.
    localFile: !process.env.VERCEL,
  };
}

/* ---------- Local JSON file ---------- */

let writeQueue: Promise<unknown> = Promise.resolve();

async function readFile(): Promise<LeadEvent[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function appendToFile(record: LeadEvent): Promise<boolean> {
  const job = writeQueue.then(async () => {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    const events = await readFile();
    events.push(record);
    const tmp = `${DATA_FILE}.${process.pid}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(events, null, 2), "utf8");
    await fs.rename(tmp, DATA_FILE);
  });
  writeQueue = job.catch(() => undefined);
  try {
    await job;
    return true;
  } catch (err) {
    console.warn("[smoke-test] Could not write local JSON file (read-only filesystem?):", (err as Error).message);
    return false;
  }
}

/* ---------- Supabase (REST, no SDK needed) ---------- */

async function appendToSupabase(record: LeadEvent): Promise<boolean> {
  const cfg = supabaseConfig();
  if (!cfg) return false;
  try {
    const res = await fetch(`${cfg.url}/rest/v1/${TABLE}`, {
      method: "POST",
      headers: {
        apikey: cfg.key,
        Authorization: `Bearer ${cfg.key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(record),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.warn("[smoke-test] Supabase insert failed:", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.warn("[smoke-test] Supabase insert error:", (err as Error).message);
    return false;
  }
}

async function readFromSupabase(): Promise<LeadEvent[] | null> {
  const cfg = supabaseConfig();
  if (!cfg) return null;
  try {
    const all: LeadEvent[] = [];
    const pageSize = 1000;
    for (let from = 0; from < 100_000; from += pageSize) {
      const res = await fetch(`${cfg.url}/rest/v1/${TABLE}?select=*&order=created_at.asc`, {
        headers: {
          apikey: cfg.key,
          Authorization: `Bearer ${cfg.key}`,
          Range: `${from}-${from + pageSize - 1}`,
        },
        cache: "no-store",
      });
      if (!res.ok) {
        console.warn("[smoke-test] Supabase read failed:", res.status, await res.text());
        return all.length ? all : null;
      }
      const rows = (await res.json()) as LeadEvent[];
      all.push(...rows);
      if (rows.length < pageSize) break;
    }
    return all;
  } catch (err) {
    console.warn("[smoke-test] Supabase read error:", (err as Error).message);
    return null;
  }
}

/* ---------- Public API ---------- */

export async function saveEvent(record: LeadEvent) {
  const [file, supabase] = await Promise.all([
    storageMode().localFile ? appendToFile(record) : Promise.resolve(false),
    appendToSupabase(record),
  ]);
  return { file, supabase };
}

export async function loadEvents(): Promise<{ events: LeadEvent[]; source: "supabase" | "file" }> {
  const fromSupabase = await readFromSupabase();
  if (fromSupabase) return { events: fromSupabase, source: "supabase" };
  return { events: await readFile(), source: "file" };
}
