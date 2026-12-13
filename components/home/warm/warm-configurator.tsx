import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Box, MessageCircle, Ruler } from "lucide-react";

// Puts the 3D configurator in front of home visitors: until 13.12.2026 only ~7% of them ever reached it
// (Vercel, 30 days: 1.269 on the home page, 90 on /configurator).
const POINTS = [
  { icon: Box, text: "Alegi modelul și culorile și îl vezi în 3D" },
  { icon: Ruler, text: "Pui dimensiunile tale, prețul se schimbă pe loc" },
  { icon: MessageCircle, text: "Primești oferta pe WhatsApp, fără formulare" },
];

export function WarmConfigurator() {
  return (
    <section className="bg-cream" aria-labelledby="home-configurator-title">
      <div className="section-shell grid items-center gap-8 pb-12 sm:pb-24 lg:grid-cols-2 lg:gap-16">
        <Link
          href="/configurator"
          className="relative block aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-sm"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src="/magazin/randari/bucatarie-l-270/alb-stejar-natur.webp"
            alt=""
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
          />
        </Link>
        <div className="text-center lg:text-left">
          <p className="eyebrow-warm">Configurator 3D</p>
          <h2 id="home-configurator-title" className="display-font mt-4 text-4xl leading-tight text-espresso sm:text-5xl">
            Află prețul în 2 minute
          </h2>
          <ul className="mx-auto mt-6 grid max-w-md gap-3 sm:mt-8 sm:gap-4 text-left lg:mx-0">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-lg leading-7 text-espresso/80">
                <Icon size={22} strokeWidth={1.7} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:mt-10 lg:justify-start">
            <Link href="/configurator" className="btn-warm btn-warm--primary">
              Configurează și vezi prețul
              <ArrowRight size={18} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
