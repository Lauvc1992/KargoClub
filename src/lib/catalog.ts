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

/** The one product we sell. Change price or contents here and the whole page follows. */
export const PRODUCT = {
  id: "complete-set",
  name: "KargoClub Licht & Opberg Set",
  price: "€ 59,95",
  includes: [
    "1,5m knipbare waterdichte COB Neon Flex strip (Warm Wit 2700K + rustige RGB-kleuren voor de kinderen)",
    "Ronde mat-zwarte klik-accu met Velcro (USB-C oplaadbaar, ca. 10–15 uur brandtijd + 2u auto-off timer)",
    "3M VHB tape, universele montageclips & straps voor EPP/hout en 2 waterdichte eindkapjes",
    "Afneembare Bakfiets-Organizer: vormvast waterafstotend 600D Oxford tasje met ritsvak en bekervakken",
  ],
} as const;

export const EVENT_TYPES = ["page_view", "order_intent_click", "waitlist_signup"] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export const DISCOUNT_CODE = "KARGOCLUB20";
