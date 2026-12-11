export const BIKE_BRANDS = [
  "Urban Arrow",
  "Lovens",
  "Babboe",
  "Cube Cargo",
  "Riese & Müller",
  "Carqon",
  "Gazelle Makki",
  "Andere bakfiets",
] as const;

export type BundleId = "standard" | "combi";

export const BUNDLES: Record<
  BundleId,
  { id: BundleId; name: string; price: string; oldPrice?: string; badge?: string }
> = {
  standard: {
    id: "standard",
    name: "KargoClub Binnen-LED Kit",
    price: "€ 39,95",
  },
  combi: {
    id: "combi",
    name: "Complete Licht & Opberg Combi-Deal",
    price: "€ 59,95",
    oldPrice: "€ 64,90",
    badge: "Meest gekozen • Bespaar € 5",
  },
};

export const EVENT_TYPES = ["page_view", "order_intent_click", "waitlist_signup"] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export const DISCOUNT_CODE = "KARGOCLUB20";
