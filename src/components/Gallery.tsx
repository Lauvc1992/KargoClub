"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { ImpressionTag, SmartImage } from "./SmartImage";

const PHOTOS = [
  { src: "/images/product-kit.jpg", alt: "Ontwerpimpressie van de KargoClub Binnen-LED Kit: neon flex strip, klik-accu, Velcro-pad, USB-C kabel en montageclips", label: "De complete kit" },
  { src: "/images/test-led-1.jpg", alt: "Impressie: de KargoClub neon flex strip brandt in Warm Wit 2700K", label: "Warm Wit 2700K" },
  { src: "/images/test-led-2.jpg", alt: "Impressie: papa fietst bij schemer langs het kanaal, de kinderen zitten in het warme KargoClub-licht", label: "Onderweg bij schemer" },
  { src: "/images/cube-cargo-install.jpg", alt: "Impressie: de strip wordt met clips op de rand van een EPP-schuimen bak geklikt", label: "Montage op EPP-schuim" },
];

function Placeholder({ label, small }: { label: string; small?: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-line/60 to-sand p-3 text-center text-moss/80">
      <ImageIcon className={small ? "size-5" : "size-10"} />
      {!small && <span className="text-sm font-medium">{label} — foto volgt</span>}
    </div>
  );
}

export function Gallery() {
  const [active, setActive] = useState(0);
  const current = PHOTOS[active];
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-card">
        <SmartImage
          key={current.src}
          src={current.src}
          alt={current.alt}
          sizes="(min-width: 1152px) 525px, (min-width: 768px) 47vw, 100vw"
          fallback={<Placeholder label={current.label} />}
        />
        <ImpressionTag />
      </div>
      <p className="mt-2 text-sm text-moss/80">
        Zo zien we KargoClub voor ons. Het is nog in ontwikkeling, dus beeld en specificaties kunnen nog wijzigen.
      </p>
      <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
        {PHOTOS.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={p.label}
            aria-current={i === active}
            className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-card transition ${
              i === active ? "border-ochre" : "border-line hover:border-sage"
            }`}
          >
            <SmartImage src={p.src} alt="" sizes="(min-width: 768px) 125px, 25vw" fallback={<Placeholder label={p.label} small />} />
          </button>
        ))}
      </div>
    </div>
  );
}
