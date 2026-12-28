"use client";

import type { EventType } from "./catalog";

export type TrackPayload = {
  email?: string;
  bundle?: string;
  bikeBrand?: string;
  source?: string;
};

/** Random id for this page visit only. Kept in memory, so nothing is stored on the visitor's device. */
let visitId: string | undefined;

function getVisitId(): string {
  // randomUUID is missing on plain http (e.g. testing on a phone over the local network).
  visitId ??= crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return visitId;
}

export async function track(event: EventType, payload: TrackPayload = {}): Promise<boolean> {
  try {
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        event,
        ...payload,
        visitorId: getVisitId(),
        path: window.location.pathname + window.location.search,
        referrer: document.referrer || undefined,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
