"use client";

import { Check, ShoppingBag } from "lucide-react";
import { BUNDLES, type BundleId } from "@/lib/catalog";
import { BrandSelect } from "./BrandSelect";
import { Gallery } from "./Gallery";
import { useOrder } from "./OrderContext";

const INCLUDES: Record<BundleId, string[]> = {
  standard: [
    "1,5m knipbare waterdichte COB Neon Flex strip (Warm Wit 2700K + rustige RGB-kleuren voor de kinderen)",
    "Ronde mat-zwarte klik-accu met Velcro (USB-C oplaadbaar, ca. 10–15 uur brandtijd + 2u auto-off timer)",
    "3M VHB tape + universele montageclips & straps voor EPP/hout",
    "2 waterdichte eindkapjes",
  ],
  combi: [
    "De volledige Binnen-LED Kit",
    "KargoClub Afneembare Bakfiets-Organizer: vormvast waterafstotend 600D Oxford tasje met ritsvak en bekervakken",
    "Brede 3M VHB Velcro-wandplaat, zodat je de organizer in 1 seconde meeneemt",
  ],
};

export function BundleSelector() {
  const { bundle, setBundle, bikeBrand, setBikeBrand, openOrder } = useOrder();
  const selected = BUNDLES[bundle];

  return (
    <section id="bestellen" className="scroll-mt-28 bg-[#F3E2DD] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-14">
        <Gallery />

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blush">Stel je pakket samen</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight text-moss sm:text-4xl">Kies jouw KargoClub-set</h2>

          <div className="mt-6">
            <span className="mb-2 block text-sm font-semibold text-moss">
              Welke bakfiets heb je? <span className="font-normal text-moss/60">(optioneel)</span>
            </span>
            <BrandSelect value={bikeBrand} onChange={setBikeBrand} placeholder="Kies je merk…" label="Merk van je bakfiets" />
            {bikeBrand && (
              <span className="mt-2 flex items-center gap-1.5 text-sm font-medium text-sage">
                <Check className="size-4" strokeWidth={3} />
                {bikeBrand === "Andere bakfiets" ? "Past op vrijwel elke bak, zonder boren." : `Past op je ${bikeBrand}, zonder boren.`}
              </span>
            )}
          </div>

          <div className="mt-6 space-y-4" role="radiogroup" aria-label="Kies je pakket">
            {(Object.keys(BUNDLES) as BundleId[]).map((id) => {
              const b = BUNDLES[id];
              const active = bundle === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setBundle(id)}
                  className={`relative w-full rounded-3xl border-2 bg-card p-5 text-left transition ${
                    active ? "border-ochre shadow-lg shadow-ochre/15" : "border-line hover:border-sage/60"
                  }`}
                >
                  {b.badge && (
                    <span className="absolute -top-3 right-5 rounded-full bg-blush px-3 py-1 text-xs font-bold text-white shadow-sm">
                      {b.badge}
                    </span>
                  )}
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        active ? "border-ochre bg-ochre" : "border-line"
                      }`}
                    >
                      {active && <span className="size-2 rounded-full bg-white" />}
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <h3 className="text-lg font-bold text-moss">{b.name}</h3>
                        <span className="whitespace-nowrap">
                          {b.oldPrice && <s className="mr-2 text-sm text-moss/50">{b.oldPrice}</s>}
                          <span className="text-xl font-extrabold text-moss">{b.price}</span>
                        </span>
                      </div>
                      <ul className="mt-3 space-y-1.5 text-sm leading-snug text-moss/80">
                        {INCLUDES[id].map((item) => (
                          <li key={item} className="flex gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-sage" strokeWidth={3} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => openOrder("bundle_selector")}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-ochre px-6 py-4 text-lg font-bold text-moss shadow-lg shadow-ochre/30 transition hover:bg-ochre-hover hover:text-white"
          >
            <ShoppingBag className="size-5" />
            In winkelmandje — {selected.price}
          </button>
          <p className="mt-3 text-center text-sm text-moss/60">Gratis verzending in BE &amp; NL • 30 dagen niet-goed-geld-terug</p>
        </div>
      </div>
    </section>
  );
}
