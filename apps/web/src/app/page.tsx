import { CatalogGridSection } from "@/components/landing/CatalogGridSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { PathAndComparison } from "@/components/landing/PathAndComparison";
import { RoadmapAndFinder } from "@/components/landing/RoadmapAndFinder";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <PathAndComparison />
      <RoadmapAndFinder />
      <CatalogGridSection />
    </main>
  );
}
