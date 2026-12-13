import { BatteryCharging, Palette, ShieldCheck } from "lucide-react";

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
      <h2 className="mx-auto max-w-2xl text-center text-3xl font-extrabold leading-tight text-sand sm:text-4xl">
        Waarom bakfietsouders kiezen voor KargoClub
      </h2>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {BENEFITS.map(({ icon: Icon, color, title, text }, i) => (
          <article key={title} className="rounded-3xl bg-card p-6 shadow-lg shadow-moss/10 sm:p-7">
            <div className={`flex size-12 items-center justify-center rounded-2xl ${color}`}>
              <Icon className="size-6" />
            </div>
            <h3 className="mt-5 text-xl font-bold leading-snug text-moss">
              <span className="text-ochre">{i + 1}.</span> {title}
            </h3>
            <p className="mt-3 leading-relaxed text-moss/75">{text}</p>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
