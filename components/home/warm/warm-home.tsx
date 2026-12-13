import { WarmHero } from "@/components/home/warm/warm-hero";
import { WarmCategories } from "@/components/home/warm/warm-categories";
import { WarmConfigurator } from "@/components/home/warm/warm-configurator";
import { WarmShop } from "@/components/home/warm/warm-shop";
import { WarmBento } from "@/components/home/warm/warm-bento";
import { WarmJourney } from "@/components/home/warm/warm-journey";
import { WarmMaterials } from "@/components/home/warm/warm-materials";
import { WarmFeatured } from "@/components/home/warm/warm-featured";
import { WarmReels } from "@/components/home/warm/warm-reels";
import { WarmFinalCta } from "@/components/home/warm/warm-final-cta";
import { WarmTabbar } from "@/components/home/warm/warm-tabbar";

export function WarmHome() {
  return (
    <>
      <main className="home-warm">
        <WarmHero />
        <WarmCategories />
        <WarmConfigurator />
        <WarmShop />
        <WarmBento />
        <WarmJourney />
        <WarmMaterials />
        <WarmFeatured />
        <WarmReels />
        <WarmFinalCta />
      </main>
      <WarmTabbar />
    </>
  );
}
