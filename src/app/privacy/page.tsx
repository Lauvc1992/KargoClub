import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Wordmark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Privacyverklaring — KargoClub",
  description: "Welke gegevens KargoClub verwerkt, waarom, hoe lang en welke rechten je hebt.",
  openGraph: { title: "Privacyverklaring — KargoClub" },
};

/** TODO: fill in before going live. Placeholders are highlighted on the page. */
const COMPANY = {
  name: "[naam of bedrijfsnaam]",
  address: "[adres]",
  number: "[ondernemingsnummer]",
  email: "hallo@kargoclub.be",
};

function Field({ children }: { children: string }) {
  return children.startsWith("[") ? <mark className="rounded bg-ochre/30 px-1 text-moss">{children}</mark> : <>{children}</>;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold text-moss">{title}</h2>
      <div className="mt-2 space-y-3 leading-relaxed text-moss/85">{children}</div>
    </section>
  );
}

export default function Privacy() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <Link href="/" aria-label="Terug naar KargoClub" className="inline-block">
        <Wordmark className="h-12 w-auto" />
      </Link>
      <h1 className="mt-8 text-3xl font-extrabold text-moss sm:text-4xl">Privacyverklaring</h1>
      <p className="mt-2 text-sm text-moss/75">Laatst bijgewerkt op 28 december 2026</p>

      <Section title="Wie zijn wij?">
        <p>
          KargoClub is een initiatief van <Field>{COMPANY.name}</Field>, <Field>{COMPANY.address}</Field>,
          ondernemingsnummer <Field>{COMPANY.number}</Field>. Wij zijn verantwoordelijk voor de verwerking van je
          gegevens. Vragen? Mail naar{" "}
          <a href={`mailto:${COMPANY.email}`} className="font-semibold underline underline-offset-2">
            {COMPANY.email}
          </a>
          .
        </p>
      </Section>

      <Section title="Welke gegevens verwerken we, en waarom?">
        <p>
          <strong>Als je je inschrijft op de wachtlijst:</strong> je e-mailadres en, als je dat invult, het merk van je
          bakfiets, samen met de set die je koos. We gebruiken die om je te laten weten wanneer je kunt bestellen en om je je vroegboekkorting te
          bezorgen. Dat doen we op basis van je toestemming.
        </p>
        <p>
          <strong>Als je de site bezoekt:</strong> dat de pagina is geopend, op welke bestelknop je klikt, welke set je koos, het tijdstip,
          de pagina waar je vandaan komt, de link waarmee je binnenkwam, je browsertype en een willekeurig nummer dat
          alleen voor dat ene bezoek geldt. Zo meten we of er genoeg interesse is om KargoClub te produceren. Dat doen we
          op basis van ons gerechtvaardigd belang. Schrijf je je in, dan is dat bezoek aan je inschrijving gekoppeld.
        </p>
      </Section>

      <Section title="Cookies">
        <p>
          We plaatsen geen cookies en bewaren niets op je toestel. We gebruiken geen advertentie- of trackingdiensten van
          derden.
        </p>
      </Section>

      <Section title="Hoe lang bewaren we je gegevens?">
        <p>
          Je inschrijving bewaren we tot je je uitschrijft, en uiterlijk 12 maanden nadat je je hebt ingeschreven.
          Bezoekgegevens verwijderen we na uiterlijk 12 maanden.
        </p>
      </Section>

      <Section title="Met wie delen we je gegevens?">
        <p>
          We verkopen je gegevens niet. Alleen de bedrijven die onze website en database technisch draaien, verwerken ze
          in onze opdracht: Vercel (hosting) en Supabase (database). Verwerken zij gegevens buiten de Europese Economische
          Ruimte, dan gebeurt dat met de waarborgen die de privacywetgeving daarvoor vraagt.
        </p>
      </Section>

      <Section title="Jouw rechten">
        <p>
          Je kunt je gegevens altijd inkijken, laten verbeteren, laten wissen, laten beperken of laten overdragen. Je kunt
          bezwaar maken tegen het meten van bezoeken en je toestemming op elk moment intrekken. Een mail naar{" "}
          {COMPANY.email} volstaat, en we antwoorden binnen een maand.
        </p>
        <p>
          Ben je niet tevreden over hoe we met je gegevens omgaan? Dan kun je een klacht indienen bij de{" "}
          <a href="https://www.gegevensbeschermingsautoriteit.be" className="font-semibold underline underline-offset-2">
            Gegevensbeschermingsautoriteit
          </a>{" "}
          in België of de{" "}
          <a href="https://autoriteitpersoonsgegevens.nl" className="font-semibold underline underline-offset-2">
            Autoriteit Persoonsgegevens
          </a>{" "}
          in Nederland.
        </p>
      </Section>

      <Link href="/" className="mt-10 inline-flex min-h-11 items-center font-semibold text-moss underline underline-offset-4">
        Terug naar de site
      </Link>
    </main>
  );
}
