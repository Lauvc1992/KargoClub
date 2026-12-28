"use client";

import { Check, ShoppingBag } from "lucide-react";
import { PRODUCT } from "@/lib/catalog";
import { BrandSelect } from "./BrandSelect";
import { Gallery } from "./Gallery";
import { useOrder } from "./OrderContext";

export function ProductOffer() {
  const { bikeBrand, setBikeBrand, openOrder } = useOrder();

  return (
    <section id="bestellen" className="scroll-mt-28 bg-[#F3E2DD] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-14">
        <Gallery />

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-moss/85">Alles in één set</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight text-moss sm:text-4xl">Licht en opbergruimte in één keer geregeld</h2>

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

          <div className="relative mt-8 rounded-3xl border-2 border-ochre bg-card p-5 shadow-lg shadow-ochre/15">
            <span className="absolute -top-3 right-5 rounded-full bg-moss px-3 py-1 text-xs font-bold text-sand shadow-sm">
              Eerste batch • 20% vroegboekkorting
            </span>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h3 className="text-lg font-bold text-moss">{PRODUCT.name}</h3>
              <span className="whitespace-nowrap text-xl font-extrabold text-moss">{PRODUCT.price}</span>
            </div>
            <ul className="mt-3 space-y-1.5 text-sm leading-snug text-moss/80">
              {PRODUCT.includes.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-sage" strokeWidth={3} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => openOrder("product_offer")}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-ochre px-6 py-4 text-lg font-bold text-ink shadow-lg shadow-ochre/30 transition hover:bg-ochre-hover"
          >
            <ShoppingBag className="size-5" />
            In winkelmandje — {PRODUCT.price}
          </button>
          <p className="mt-3 text-center text-sm text-moss/85">Gratis verzending in BE &amp; NL • 30 dagen niet-goed-geld-terug</p>
        </div>
      </div>
    </section>
  );
}
