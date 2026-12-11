"use client";

import type { BundleId, EventType } from "./catalog";

export type TrackPayload = {
  email?: string;
  bundle?: BundleId;
  bikeBrand?: string;
  source?: string;
};

function visitorId(): string {
  try {
    let id = localStorage.getItem("kc_vid");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("kc_vid", id);
    }
    return id;
  } catch {
    return "anonymous";
  }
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
        visitorId: visitorId(),
        path: window.location.pathname + window.location.search,
        referrer: document.referrer || undefined,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
