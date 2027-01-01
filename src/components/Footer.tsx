import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/catalog";
import { Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-moss pb-28 pt-12 text-sand md:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <Wordmark className="h-14 w-auto" color="#F5EFE6" />
          <p className="mt-3 text-sm font-semibold tracking-[0.25em] text-sand/80">RIDE • CARRY • ENJOY</p>
        </div>
        <div className="space-y-2 text-sm text-sand/75 md:max-w-sm md:text-right">
          {CONTACT_EMAIL && (
            <p>
              Vragen? Mail ons op{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-block py-2 font-semibold text-sand underline-offset-4 hover:underline">
                {CONTACT_EMAIL}
              </a>
            </p>
          )}
          <p>
            KargoClub is in voorbereiding: we peilen de interesse voordat we gaan produceren. Alle beelden zijn impressies. Je betaalt vandaag
            niets. Je e-mailadres gebruiken we alleen om je te laten weten wanneer je kunt bestellen, en je kunt je
            altijd uitschrijven.
          </p>
          <p>
            <Link href="/privacy" className="inline-block py-2 font-semibold text-sand underline underline-offset-4">
              Privacyverklaring
            </Link>
          </p>
          <p className="text-sand/70">© {new Date().getFullYear()} kargo club. Alle merknamen zijn eigendom van hun respectieve eigenaars.</p>
        </div>
      </div>
    </footer>
  );
}
