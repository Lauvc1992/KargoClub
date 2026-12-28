import { BatteryCharging, Palette, ShieldCheck } from "lucide-react";
import { SmartImage } from "./SmartImage";

const BENEFITS = [
  {
    icon: BatteryCharging,
    color: "bg-ochre/20 text-caramel",
    title: "Geen gedoe met losse powerbanks",
    text: "De oplaadbare accu zit ingebouwd in de compacte ronde controller. Klik hem los van het klittenband in de bak en laad hem binnen op via USB-C.",
  },
  {
    icon: ShieldCheck,
    color: "bg-sage/20 text-sage",
    title: "Past in élke bak (ook zonder regenhuif)",
    text: "Zowel in de winter onder de huif als tijdens zomeravonden. Geleverd met zowel krachtige 3M VHB-tape (voor hout/kunststof) als montageclips met klittenband-straps (voor ruw EPP-schuim zoals Urban Arrow en Lovens).",
  },
  {
    icon: Palette,
    color: "bg-blush/25 text-blush",
    title: "Veilig Warm Wit voor jou, feest voor de kinderen",
    text: "Egale COB Neon Flex zonder verblindende LED-puntjes. Schakel met één druk op de knop tussen veilig Warm Wit (2700K) en zachte RGB-kleuren.",
  },
];

export function Benefits() {
  return (
    <section className="bg-blush py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <h2 className="mx-auto max-w-2xl text-center text-3xl font-extrabold leading-tight text-moss sm:text-4xl">
        Waarom KargoClub in élke bakfiets thuishoort
      </h2>
      <div className="mt-10 grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-stretch">
        <figure className="relative aspect-[4/5] overflow-hidden sm:max-md:aspect-[4/3] md:aspect-auto rounded-3xl shadow-lg shadow-moss/20">
          <SmartImage
            src="/images/test-led-2.jpg"
            alt="Papa fietst bij schemer langs het kanaal, de kinderen zitten in het warme KargoClub-licht"
            sizes="(min-width: 1152px) 490px, (min-width: 768px) 43vw, 100vw"
            fallback={<div className="h-full w-full bg-moss" />}
          />
        </figure>
        <div className="grid gap-4">
        {BENEFITS.map(({ icon: Icon, color, title, text }, i) => (
          <article key={title} className="flex gap-4 rounded-3xl bg-card p-5 shadow-lg shadow-moss/10 sm:p-6">
            <div className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${color}`}>
              <Icon className="size-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold leading-snug text-moss sm:text-xl">
                <span className="text-caramel-dark">{i + 1}.</span> {title}
              </h3>
              <p className="mt-2 leading-relaxed text-moss/85">{text}</p>
            </div>
          </article>
        ))}
        </div>
      </div>
      </div>
    </section>
  );
}
