import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { parseSelection, selectionName } from "@/lib/catalog";
import { loadEvents, storageMode } from "@/lib/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "KargoClub — Smoke test stats", robots: { index: false, follow: false } };

// No default on purpose: this repo is public, and the page lists email addresses.
const ADMIN_KEY = process.env.ADMIN_STATS_KEY;

function pct(n: number, d: number) {
  return d ? `${((n / d) * 100).toFixed(1).replace(".", ",")}%` : "—";
}

function Stat({ label, value, hint, accent }: { label: string; value: string | number; hint?: string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 ${accent ? "border-ochre bg-ochre/10" : "border-line bg-card"}`}>
      <p className="text-sm font-medium text-moss/60">{label}</p>
      <p className="mt-1 font-display text-3xl font-extrabold text-moss">{value}</p>
      {hint && <p className="mt-1 text-xs text-moss/50">{hint}</p>}
    </div>
  );
}

function choice(bundle?: string | null) {
  const selection = parseSelection(bundle);
  return selection && selectionName(selection);
}

export default async function AdminStats({ searchParams }: { searchParams: Promise<{ key?: string }> }) {
  const { key } = await searchParams;
  if (!ADMIN_KEY || key !== ADMIN_KEY) notFound();

  const { events, source } = await loadEvents();
  const mode = storageMode();

  const views = events.filter((e) => e.event === "page_view");
  const clicks = events.filter((e) => e.event === "order_intent_click");
  const signups = events.filter((e) => e.event === "waitlist_signup");
  const visits = new Set(views.map((e) => e.visitor_id).filter(Boolean)).size;
  const clickingVisits = new Set(clicks.map((e) => e.visitor_id).filter(Boolean)).size;
  const uniqueEmails = new Set(signups.map((e) => e.email)).size;

  const countBy = <T extends string>(list: typeof events, pick: (e: (typeof events)[number]) => T | null | undefined) => {
    const m = new Map<string, number>();
    for (const e of list) {
      const k = pick(e) || "Onbekend";
      m.set(k, (m.get(k) ?? 0) + 1);
    }
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  };

  const clicksBySource = countBy(clicks, (e) => e.source);
  const clicksByChoice = countBy(clicks, (e) => choice(e.bundle));
  const signupsByChoice = countBy(signups, (e) => choice(e.bundle));
  const signupsByBrand = countBy(signups, (e) => e.bike_brand);
  const rows = [...signups].sort((a, b) => b.created_at.localeCompare(a.created_at));

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-sage">KargoClub smoke test</p>
          <h1 className="text-3xl font-extrabold text-moss">Dashboard</h1>
        </div>
        <p className="rounded-full border border-line bg-card px-3 py-1 text-xs text-moss/70">
          Bron: {source === "supabase" ? "Supabase" : "data/smoke-test-leads.json"} · {events.length} events
        </p>
      </div>

      {!mode.supabase && !mode.localFile && (
        <div className="mt-6 rounded-2xl border border-caramel/40 bg-caramel/10 p-4 text-sm text-moss">
          <strong>Let op:</strong> deze deployment draait op Vercel zonder Supabase. Het bestandssysteem is daar
          read-only, dus events worden <strong>niet</strong> opgeslagen. Stel <code>NEXT_PUBLIC_SUPABASE_URL</code> en{" "}
          <code>SUPABASE_SERVICE_ROLE_KEY</code> in (zie README).
        </div>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="Paginaweergaven" value={views.length} hint={`${visits} bezoeken`} />
        <Stat label="“Reserveer”-kliks" value={clicks.length} hint={`${clickingVisits} bezoeken met een klik`} />
        <Stat
          label="Conversie naar reserveerklik"
          value={pct(clicks.length, views.length)}
          hint={`per bezoek: ${pct(clickingVisits, visits)}`}
          accent
        />
        <Stat label="Wachtlijst-inschrijvingen" value={signups.length} hint={`${uniqueEmails} unieke e-mails · ${pct(signups.length, clicks.length)} van kliks`} />
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {[
          { title: "Kliks per knop", data: clicksBySource },
          { title: "Kliks per keuze", data: clicksByChoice },
          { title: "Inschrijvingen per keuze", data: signupsByChoice },
          { title: "Inschrijvingen per bakfiets", data: signupsByBrand },
        ].map(({ title, data }) => (
          <div key={title} className="rounded-2xl border border-line bg-card p-5">
            <h2 className="text-sm font-bold text-moss">{title}</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              {data.length === 0 && <li className="text-moss/50">Nog geen data</li>}
              {data.map(([k, v]) => (
                <li key={k} className="flex justify-between gap-3">
                  <span className="text-moss/75">{k}</span>
                  <span className="font-semibold tabular-nums text-moss">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-card">
        <h2 className="border-b border-line px-5 py-4 text-sm font-bold text-moss">Verzamelde e-mails ({rows.length})</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-sand text-xs uppercase tracking-wider text-moss/60">
              <tr>
                <th className="px-5 py-3">Datum</th>
                <th className="px-5 py-3">E-mail</th>
                <th className="px-5 py-3">Bakfiets</th>
                <th className="px-5 py-3">Keuze</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-6 text-center text-moss/50">
                    Nog geen inschrijvingen
                  </td>
                </tr>
              )}
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="whitespace-nowrap px-5 py-3 text-moss/70">
                    {new Date(r.created_at).toLocaleString("nl-BE", { timeZone: "Europe/Brussels", dateStyle: "short", timeStyle: "short" })}
                  </td>
                  <td className="px-5 py-3 font-medium text-moss">{r.email}</td>
                  <td className="px-5 py-3 text-moss/75">{r.bike_brand || "—"}</td>
                  <td className="px-5 py-3 text-moss/75">{choice(r.bundle) || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
