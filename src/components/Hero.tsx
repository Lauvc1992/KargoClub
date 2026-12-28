import { Check, Moon, Sparkles } from "lucide-react";
import { PRODUCT } from "@/lib/catalog";
import { OrderButton } from "./OrderContext";
import { SmartImage } from "./SmartImage";

const TRUST = ["Past op hout, EPP-schuim & kunststof", "Klik-accu oplaadbaar via USB-C", "30 dagen niet-goed-geld-terug"];

function ComparisonFallback() {
  return (
    <div className="grid h-full w-full grid-cols-2">
      <div className="relative flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#14161a] to-[#22262b] p-4">
        <Moon className="size-8 text-white/30" />
        <div className="h-16 w-24 rounded-t-[40px] border-2 border-white/10 bg-white/5 sm:h-24 sm:w-36" />
      </div>
      <div className="relative flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#1b1a17] to-[#2b2418] p-4">
        <Sparkles className="size-8 text-ochre" />
        <div className="animate-glow h-16 w-24 rounded-t-[40px] border-2 border-ochre/80 bg-gradient-to-b from-ochre/50 to-ochre/10 shadow-[0_0_40px_10px_rgba(212,155,66,0.45)] sm:h-24 sm:w-36" />
      </div>
    </div>
  );
}

function TrustList({ className }: { className: string }) {
  return (
    <ul className={`flex-col gap-2 text-sm text-moss/80 sm:flex-row sm:flex-wrap sm:gap-x-5 ${className}`}>
      {TRUST.map((t) => (
        <li key={t} className="flex items-center gap-1.5">
          <Check className="size-4 shrink-0 text-sage" strokeWidth={3} />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Hero() {
  return (
    <section className="relative mx-auto grid max-w-6xl gap-8 px-4 pb-14 pt-6 sm:px-6 md:grid-cols-[1fr_1.15fr] md:items-center md:gap-12 md:pt-14">
      <div>
        <span className="inline-flex items-center rounded-full bg-blush/25 px-3.5 py-1.5 text-xs font-semibold text-moss sm:text-sm">
          Nieuw • Voor veiligheid &amp; sfeer in elke bak
        </span>
        <h1 className="mt-4 text-[2rem] font-extrabold leading-[1.08] text-moss sm:text-5xl lg:text-[3.4rem]">
          Zie je kinderen én word gezien in het donker.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-moss/80 sm:text-lg">
          Universele, oplaadbare binnenverlichting voor élke bakfiets. Binnen 5 minuten gemonteerd zonder boren of
          gedoe met losse powerbanks.
        </p>
        <OrderButton
          source="hero"
          className="mt-7 flex w-full items-center justify-center rounded-2xl bg-ochre px-8 py-4 text-lg font-bold text-ink shadow-lg shadow-ochre/30 transition hover:-translate-y-0.5 hover:bg-ochre-hover sm:w-auto"
        >
          Nu bestellen — {PRODUCT.price}
        </OrderButton>
        <TrustList className="mt-5 hidden md:flex" />
      </div>

      <div className="relative">
        <div aria-hidden="true" className="absolute -inset-4 -z-0 rounded-[2.5rem] bg-blush/60 blur-2xl sm:-inset-6" />
      <figure className="relative overflow-hidden rounded-3xl border border-line bg-card shadow-xl shadow-moss/10">
        <div className="relative aspect-[4/3]">
          <SmartImage
            src="/images/hero-comparison.jpg"
            alt="Bakfiets met regenhuif in het donker: links zonder binnenverlichting, rechts met warm 2700K KargoClub-licht"
            sizes="(min-width: 1152px) 590px, (min-width: 768px) 52vw, 100vw"
            fallback={<ComparisonFallback />}
            priority
          />
        </div>
        <figcaption className="grid grid-cols-2 text-center text-xs font-semibold sm:text-sm">
          <span className="border-r border-line px-3 py-3 text-moss/80">Zonder binnenverlichting</span>
          <span className="flex items-center justify-center gap-1.5 px-3 py-3 text-caramel-dark">
            <Sparkles className="size-4 shrink-0" /> Met KargoClub LED<span className="hidden lg:inline"> · 2700K</span>
          </span>
        </figcaption>
      </figure>
      </div>
      {/* On phones the before/after photo comes first: it is the strongest argument. */}
      <TrustList className="flex md:hidden" />
    </section>
  );
}
