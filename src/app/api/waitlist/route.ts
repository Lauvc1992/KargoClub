import { NextResponse } from "next/server";
import { BIKE_BRANDS, EVENT_TYPES, parseSelection, selectionId, type EventType } from "@/lib/catalog";
import { saveEvent, type LeadEvent } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max = 200): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim().slice(0, max);
  return v || null;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Ongeldige aanvraag." }, { status: 400 });
  }

  const event = body.event as EventType;
  if (!EVENT_TYPES.includes(event)) {
    return NextResponse.json({ ok: false, error: "Onbekend event." }, { status: 400 });
  }

  const email = clean(body.email, 254)?.toLowerCase() ?? null;
  if (event === "waitlist_signup" && (!email || !EMAIL_RE.test(email))) {
    return NextResponse.json({ ok: false, error: "Vul een geldig e-mailadres in." }, { status: 400 });
  }

  const selection = parseSelection(body.bundle);
  const brandRaw = clean(body.bikeBrand, 60);
  const bikeBrand = brandRaw && (BIKE_BRANDS as readonly string[]).includes(brandRaw) ? brandRaw : brandRaw ? "Andere bakfiets" : null;

  const record: LeadEvent = {
    id: crypto.randomUUID(),
    event,
    created_at: new Date().toISOString(),
    email: event === "waitlist_signup" ? email : null,
    bundle: selection && selectionId(selection),
    bike_brand: bikeBrand,
    source: clean(body.source, 60),
    visitor_id: clean(body.visitorId, 64),
    path: clean(body.path, 300),
    referrer: clean(body.referrer, 300),
    user_agent: clean(request.headers.get("user-agent"), 300),
  };

  const stored = await saveEvent(record);
  // Never confirm a signup we did not save. Lost clicks and page views stay invisible to the visitor.
  if (event === "waitlist_signup" && !stored.file && !stored.supabase) {
    return NextResponse.json({ ok: false, error: "Je inschrijving kon niet worden bewaard." }, { status: 503 });
  }
  return NextResponse.json({ ok: true, stored });
}
