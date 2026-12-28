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

/**
 * Products and prices (in cents). Change them here and the whole page follows.
 * Visitors pick one light kit and can add the organizer to it.
 */
export type LightId = "warm-wit" | "kleur";

export const LIGHTS: Record<LightId, { name: string; short: string; tagline: string; strip: string; cents: number }> = {
  "warm-wit": {
    name: "Binnen-LED Kit Warm Wit",
    short: "Warm wit",
    tagline: "Rustig, gezellig licht (2700K)",
    strip: "1,5m knipbare waterdichte COB Neon Flex strip in Warm Wit (2700K)",
    cents: 5995,
  },
  kleur: {
    name: "Binnen-LED Kit Kleur",
    short: "Gekleurd",
    tagline: "Rustige RGB-kleuren voor de kinderen",
    strip: "1,5m knipbare waterdichte COB Neon Flex strip met rustige RGB-kleuren",
    cents: 5995,
  },
};

export const ORGANIZER = {
  name: "Afneembare Bakfiets-Organizer",
  description: "Vormvast waterafstotend 600D Oxford tasje met ritsvak en bekervakken. Klikt met Velcro op de meegeleverde wandplaat.",
  cents: 2000,
};

export type Selection = { light: LightId; organizer: boolean };

export function formatPrice(cents: number) {
  // Non-breaking space keeps the euro sign and the amount on one line.
  return `€\u00a0${(cents / 100).toFixed(2).replace(".", ",")}`;
}

export function selectionTotal({ light, organizer }: Selection) {
  return LIGHTS[light].cents + (organizer ? ORGANIZER.cents : 0);
}

export function selectionName({ light, organizer }: Selection) {
  return LIGHTS[light].name + (organizer ? " + Organizer" : "");
}

/** Stored in the `bundle` column, e.g. "warm-wit" or "kleur+organizer". */
export function selectionId({ light, organizer }: Selection) {
  return light + (organizer ? "+organizer" : "");
}

export function parseSelection(id: unknown): Selection | null {
  if (typeof id !== "string") return null;
  const [light, extra, ...rest] = id.split("+");
  if (!Object.hasOwn(LIGHTS, light) || rest.length || (extra !== undefined && extra !== "organizer")) return null;
  return { light: light as LightId, organizer: extra === "organizer" };
}

export const EVENT_TYPES = ["page_view", "order_intent_click", "waitlist_signup"] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export const DISCOUNT_CODE = "KARGOCLUB20";
