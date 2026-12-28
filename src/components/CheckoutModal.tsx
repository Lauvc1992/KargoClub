"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy, Gift, Loader2, Mail, X } from "lucide-react";
import { DISCOUNT_CODE, selectionId, selectionName } from "@/lib/catalog";
import { BrandSelect } from "./BrandSelect";
import Link from "next/link";
import { track } from "@/lib/track";
import { Total, useOrder } from "./OrderContext";

export function CheckoutModal({ onClose }: { onClose: () => void }) {
  const { selection, bikeBrand, setBikeBrand } = useOrder();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !dialogRef.current) return;
      // Keep keyboard focus inside the dialog.
      const items = dialogRef.current.querySelectorAll<HTMLElement>("button:not(:disabled), a[href], input, select");
      const first = items[0];
      const last = items[items.length - 1];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && at === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // On touch devices focusing the input opens the keyboard and hides the offer, so focus the dialog instead.
    const touch = window.matchMedia("(pointer: coarse)").matches;
    (touch ? dialogRef.current : inputRef.current)?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus({ preventScroll: true });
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
    const saved = await track("waitlist_signup", {
      email: email.trim(),
      bundle: selectionId(selection),
      bikeBrand: bikeBrand || undefined,
      source: "checkout_modal",
    });
    if (!saved) {
      setError("Je inschrijving is niet gelukt. Probeer het opnieuw, of mail ons op hallo@kargoclub.be.");
      setStatus("idle");
      return;
    }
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
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-pop-in relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-sand p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-2xl outline-none sm:rounded-3xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Sluiten"
          className="absolute right-3 top-3 rounded-full p-3 text-moss/80 transition hover:bg-line hover:text-moss"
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

            <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-line bg-card px-4 py-3 text-sm">
              <span className="font-medium text-moss">{selectionName(selection)}</span>
              <span className="whitespace-nowrap font-bold text-moss"><Total /></span>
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
                    className="w-full rounded-2xl border border-line bg-card py-3.5 pl-12 pr-4 text-base text-moss outline-none transition placeholder:text-moss/70 focus:border-ochre focus:ring-4 focus:ring-ochre/20"
                  />
                </div>
              </label>
              <BrandSelect value={bikeBrand} onChange={setBikeBrand} placeholder="Mijn bakfiets (optioneel)" label="Merk van je bakfiets (optioneel)" />
              {error && <p className="text-sm font-semibold text-[#9A3B1E]" role="alert">{error}</p>}
              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ochre px-6 py-4 text-base font-bold text-ink shadow-lg shadow-ochre/30 transition hover:bg-ochre-hover disabled:opacity-70"
              >
                {status === "sending" && <Loader2 className="size-5 animate-spin" />}
                Claim mijn 20% vroegboekkorting
              </button>
              <p className="text-center text-xs text-moss/85">
                We mailen je alleen over de eerste levering en je korting. Uitschrijven kan altijd. Lees onze{" "}
                <Link href="/privacy" target="_blank" className="font-semibold underline underline-offset-2">
                  privacyverklaring
                </Link>
                .
              </p>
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
              {copied ? <Check className="size-5 text-sage" /> : <Copy className="size-5 text-moss/80" />}
            </button>
            <p className="mt-2 text-xs text-moss/80">{copied ? "Gekopieerd!" : "Tik om te kopiëren"}</p>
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
