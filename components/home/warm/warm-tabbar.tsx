"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Box, LayoutGrid } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { contactDetails } from "@/lib/site-data";

// Mobile-only sticky action bar (homepage). App-like: persistent primary CTA
// flanked by portfolio nav and quick WhatsApp contact. It slides away while the
// visitor scrolls down (with Safari's own bars it covered a fifth of the screen)
// and comes back as soon as they scroll up or reach the end of the page.
export function WarmTabbar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const atEnd = window.innerHeight + y >= document.documentElement.scrollHeight - 80;
        if (y < 120 || atEnd) setHidden(false);
        else if (y > last + 8) setHidden(true);
        else if (y < last - 8) setHidden(false);
        last = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav className={`warm-tabbar lg:hidden ${hidden ? "is-hidden" : ""}`} aria-label="Acțiuni rapide">
      <Link href="/portfolio" className="warm-tabbar__side">
        <LayoutGrid size={20} strokeWidth={1.7} />
        <span>Portofoliu</span>
      </Link>

      <Link href="/configurator" className="warm-tabbar__side">
        <Box size={20} strokeWidth={1.7} />
        <span>Preț 3D</span>
      </Link>

      <Link href="/cere-oferta" className="warm-tabbar__cta">
        Cere o ofertă
      </Link>

      <a
        href={contactDetails.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="warm-tabbar__icon"
        aria-label="Scrie-ne pe WhatsApp"
      >
        <WhatsAppIcon size={20} />
      </a>
    </nav>
  );
}
