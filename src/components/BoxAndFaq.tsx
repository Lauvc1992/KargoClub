import { CheckCircle2, ChevronDown, Package } from "lucide-react";
import { formatPrice, ORGANIZER } from "@/lib/catalog";
import { OrderButton } from "./OrderContext";

const BOX = [
  "1,5m COB Neon Flex strip in warm wit (knipbaar om de 5 cm, waterdicht)",
  "Ronde mat-zwarte klik-accu met ingebouwde controller",
  "USB-C laadkabel",
  "Velcro-pad voor de klik-accu",
  "3M VHB-tape voor hout & kunststof",
  "Universele montageclips met klittenband-straps voor EPP-schuim",
  "2 waterdichte siliconen eindkapjes",
];

const FAQ = [
  {
    q: "Kan ik KargoClub nu al kopen?",
    a: "Nog niet. KargoClub is in ontwikkeling en we peilen eerst of er genoeg interesse is. Je reserveert zonder te betalen en zit nergens aan vast. Zodra je kunt bestellen, krijg je bericht en 20% vroegboekkorting.",
  },
  {
    q: "Blijft dit goed zitten op ruw EPP-schuim (zoals Urban Arrow of Lovens)?",
    a: "Daar is het ontwerp op gemaakt. Op ruw EPP-schuim hecht gewone tape slecht, daarom combineren we twee systemen: 3M VHB-tape als basis en montageclips met klittenband-straps die de strip rond de rand van de bak vastklemmen. Op hout of kunststof is de tape bedoeld als enige bevestiging.",
  },
  {
    q: "Heb ik een USB-poort op mijn bakfiets nodig?",
    a: "Nee. KargoClub is 100% plug-and-play: de oplaadbare accu zit ingebouwd in de ronde controller. Je klikt hem los van het klittenband, laadt hem binnen op via USB-C en klikt hem terug. Geen kabels naar de fietsaccu, geen losse powerbank.",
  },
  {
    q: "Kan ik de strip zelf op maat knippen?",
    a: "Ja, de strip is om de 5 cm knipbaar. Na het knippen schuif je er een van de meegeleverde waterdichte siliconen eindkapjes over, zodat de strip ook na het inkorten waterdicht blijft.",
  },
  {
    q: "Is het licht niet te fel voor mijn kinderen?",
    a: "Nee. De COB Neon Flex geeft een egaal, diffuus licht zonder verblindende LED-puntjes, gefilterd door zacht siliconen. Je monteert de strip zo dat het licht naar beneden in de bak schijnt: gezellig en veilig zichtbaar, zonder dat het in de oogjes schijnt.",
  },
];

export function BoxAndFaq() {
  return (
    <section className="bg-card/60 py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-14">
        <div>
          <div className="rounded-3xl bg-moss p-7 text-sand sm:p-9">
            <Package className="size-8 text-ochre" />
            <h2 className="mt-4 text-3xl font-extrabold text-sand">Wat komt er in de doos?</h2>
            <ul className="mt-6 space-y-3">
              {BOX.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ochre" />
                  <span className="text-sand/90">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-2xl bg-blush/30 p-3 text-sm font-semibold text-sand">
              Extra: {ORGANIZER.name} met 3M VHB Velcro-wandplaat voor + {formatPrice(ORGANIZER.cents)}
            </p>
            <OrderButton
              source="box_section"
              className="mt-7 w-full rounded-2xl bg-ochre px-6 py-4 text-base font-bold text-ink transition hover:bg-ochre-hover"
            >
              Reserveer nu
            </OrderButton>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-extrabold text-moss sm:text-4xl">Veelgestelde vragen</h2>
          <div className="mt-6 space-y-3">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group rounded-2xl border border-line bg-card px-5 open:border-blush/60 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-moss [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown className="size-5 shrink-0 text-blush transition group-open:rotate-180" />
                </summary>
                <p className="pb-5 leading-relaxed text-moss/85">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
