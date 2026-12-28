"use client";

import { Check, ShoppingBag } from "lucide-react";
import { formatPrice, LIGHTS, ORGANIZER, type LightId } from "@/lib/catalog";
import { BrandSelect } from "./BrandSelect";
import { Gallery } from "./Gallery";
import { Total, useOrder } from "./OrderContext";

const INCLUDED = [
  "Ronde mat-zwarte klik-accu met Velcro (USB-C oplaadbaar, ca. 10–15 uur brandtijd + 2u auto-off timer)",
  "3M VHB tape, universele montageclips & straps voor EPP/hout en 2 waterdichte eindkapjes",
];

const FOCUS = "has-focus-visible:ring-4 has-focus-visible:ring-ochre/40";

export function ProductOffer() {
  const { selection, setSelection, bikeBrand, setBikeBrand, openOrder } = useOrder();

  return (
    <section id="bestellen" className="scroll-mt-28 bg-[#F3E2DD] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-14">
        <Gallery />

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-moss/85">Stel je set samen</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight text-moss sm:text-4xl">Kies jouw KargoClub-licht</h2>

          <div className="mt-6">
            <span className="mb-2 block text-sm font-semibold text-moss">
              Welke bakfiets heb je? <span className="font-normal text-moss/80">(optioneel)</span>
            </span>
            <BrandSelect value={bikeBrand} onChange={setBikeBrand} placeholder="Kies je merk…" label="Merk van je bakfiets" />
            {bikeBrand && (
              <span className="mt-2 flex items-center gap-1.5 text-sm font-medium text-moss">
                <Check className="size-4" strokeWidth={3} />
                {bikeBrand === "Andere bakfiets" ? "Past op vrijwel elke bak, zonder boren." : `Past op je ${bikeBrand}, zonder boren.`}
              </span>
            )}
          </div>

          <fieldset className="mt-6">
            <legend className="mb-2 text-sm font-semibold text-moss">Welk licht wil je?</legend>
            <div className="grid gap-3 sm:max-md:grid-cols-2 lg:grid-cols-2">
              {(Object.keys(LIGHTS) as LightId[]).map((id) => {
                const light = LIGHTS[id];
                const active = selection.light === id;
                return (
                  <label
                    key={id}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 bg-card p-4 transition ${FOCUS} ${
                      active ? "border-ochre shadow-lg shadow-ochre/15" : "border-line hover:border-sage/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="light"
                      value={id}
                      checked={active}
                      onChange={() => setSelection({ ...selection, light: id })}
                      className="mt-1 size-5 shrink-0 accent-caramel-dark outline-none"
                    />
                    <span>
                      <span className="block font-bold text-moss">{light.short}</span>
                      <span className="block text-sm leading-snug text-moss/80">{light.tagline}</span>
                      <span className="mt-1 block text-lg font-extrabold text-moss">{formatPrice(light.cents)}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <ul className="mt-4 space-y-1.5 text-sm leading-snug text-moss/85">
            {[LIGHTS[selection.light].strip, ...INCLUDED].map((item) => (
              <li key={item} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-moss" strokeWidth={3} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <label
            className={`mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border-2 bg-card p-4 transition ${FOCUS} ${
              selection.organizer ? "border-ochre shadow-lg shadow-ochre/15" : "border-dashed border-blush hover:border-sage/60"
            }`}
          >
            <input
              type="checkbox"
              checked={selection.organizer}
              onChange={(e) => setSelection({ ...selection, organizer: e.target.checked })}
              className="mt-1 size-5 shrink-0 accent-caramel-dark outline-none"
            />
            <span className="flex-1">
              <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="font-bold text-moss">Voeg de organizer toe</span>
                <span className="whitespace-nowrap font-extrabold text-moss">+ {formatPrice(ORGANIZER.cents)}</span>
              </span>
              <span className="mt-1 block text-sm leading-snug text-moss/80">{ORGANIZER.description}</span>
            </span>
          </label>

          <button
            type="button"
            onClick={() => openOrder("product_offer")}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-ochre px-4 py-4 text-base font-bold min-[360px]:text-lg text-ink shadow-lg shadow-ochre/30 transition hover:bg-ochre-hover"
          >
            <ShoppingBag className="size-5" />
            In winkelmandje — <Total />
          </button>
          <p className="mt-3 text-center text-sm font-semibold text-moss">Eerste batch: 20% vroegboekkorting als je je nu inschrijft</p>
          <p className="mt-1 text-center text-sm text-moss/85">Gratis verzending in BE &amp; NL • 30 dagen niet-goed-geld-terug</p>
        </div>
      </div>
    </section>
  );
}
