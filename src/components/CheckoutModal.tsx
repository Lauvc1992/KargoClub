"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy, Gift, Loader2, Mail, X } from "lucide-react";
import { BUNDLES, DISCOUNT_CODE } from "@/lib/catalog";
import { BrandSelect } from "./BrandSelect";
import { track } from "@/lib/track";
import { useOrder } from "./OrderContext";

export function CheckoutModal({ onClose }: { onClose: () => void }) {
  const { bundle, bikeBrand, setBikeBrand } = useOrder();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const selected = BUNDLES[bundle];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Vul een geldig e-mailadres in.");
      return;
    }
    setStatus("sending");
    await track("waitlist_signup", {
      email: email.trim(),
      bundle,
      bikeBrand: bikeBrand || undefined,
      source: "checkout_modal",
    });
    // Always show success: the lead is valuable to us, the visitor shouldn't see storage hiccups.
    setStatus("done");
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(DISCOUNT_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-moss/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-pop-in relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-sand p-6 shadow-2xl sm:rounded-3xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Sluiten"
          className="absolute right-4 top-4 rounded-full p-2 text-moss/60 transition hover:bg-line hover:text-moss"
        >
          <X className="size-5" />
        </button>

        {status !== "done" ? (
          <>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blush/25 px-3 py-1 text-xs font-semibold text-moss">
              <Gift className="size-3.5 text-caramel" /> Vroegboekers-voordeel
            </div>
            <h2 id="checkout-title" className="text-2xl font-extrabold text-moss sm:text-3xl">
              Je bent er vroeg bij! 🎉
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-moss/80">
              Onze allereerste productiebatch van KargoClub wordt momenteel klaargemaakt. Omdat we nog geen voorraad
              uitleveren, rekenen we vandaag nog niets af.
            </p>
            <p className="mt-3 font-semibold leading-relaxed text-moss">
              Laat je e-mailadres achter en ontvang direct bericht + 20% vroegboekkorting zodra de eerste levering binnen
              is.
            </p>

            <div className="mt-5 flex items-center justify-between rounded-2xl border border-line bg-card px-4 py-3 text-sm">
              <span className="font-medium text-moss">{selected.name}</span>
              <span className="whitespace-nowrap font-bold text-moss">{selected.price}</span>
            </div>

            <form onSubmit={submit} className="mt-4 space-y-3" noValidate>
              <label className="block">
                <span className="sr-only">E-mailadres</span>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-sage" />
                  <input
                    ref={inputRef}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    placeholder="jouw@email.be"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-2xl border border-line bg-card py-3.5 pl-12 pr-4 text-base text-moss outline-none transition placeholder:text-moss/40 focus:border-ochre focus:ring-4 focus:ring-ochre/20"
                  />
                </div>
              </label>
              <BrandSelect value={bikeBrand} onChange={setBikeBrand} placeholder="Mijn bakfiets (optioneel)" label="Merk van je bakfiets (optioneel)" />
              {error && <p className="text-sm font-medium text-caramel">{error}</p>}
              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ochre px-6 py-4 text-base font-bold text-moss shadow-lg shadow-ochre/30 transition hover:bg-ochre-hover hover:text-white disabled:opacity-70"
              >
                {status === "sending" && <Loader2 className="size-5 animate-spin" />}
                Claim mijn 20% vroegboekkorting
              </button>
              <p className="text-center text-xs text-moss/60">Geen spam. Uitschrijven kan altijd met één klik.</p>
            </form>
          </>
        ) : (
          <div className="py-2 text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-blush text-white">
              <Check className="size-7" strokeWidth={3} />
            </div>
            <h2 id="checkout-title" className="text-2xl font-extrabold text-moss sm:text-3xl">
              Bedankt, je plek is gereserveerd!
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-moss/80">
              We sturen je een bericht zodra de eerste levering binnen is. Je persoonlijke vroegboekkorting van 20% staat
              alvast klaar:
            </p>
            <button
              type="button"
              onClick={copyCode}
              className="mx-auto mt-5 flex items-center gap-3 rounded-2xl border-2 border-dashed border-ochre bg-card px-6 py-4 font-display text-2xl font-extrabold tracking-wider text-moss transition hover:bg-ochre/10"
            >
              {DISCOUNT_CODE}
              {copied ? <Check className="size-5 text-sage" /> : <Copy className="size-5 text-moss/50" />}
            </button>
            <p className="mt-2 text-xs text-moss/60">{copied ? "Gekopieerd!" : "Tik om te kopiëren"}</p>
            <p className="mt-5 text-sm text-moss/70">Fijne ritjes, en tot snel in de KargoClub! 🚲</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-2xl bg-moss px-6 py-3.5 font-semibold text-sand transition hover:bg-moss-light"
            >
              Terug naar de pagina
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
