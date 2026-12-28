import type { Metadata } from "next";
import { CorporateHero } from "@/components/corporate/CorporateHero";
import { RolloutPhases } from "@/components/corporate/RolloutPhases";
import { TeamTraining } from "@/components/corporate/TeamTraining";
import { ConsultationCta } from "@/components/corporate/ConsultationCta";

export const metadata: Metadata = {
  title: "Enterprise Solutions & Organisational Agility — Juneeth Consulting",
  description:
    "Organisational agility rollout for enterprises: SAFe® consulting, team training by audience, and discovery consultations with Juneeth Consulting.",
};

export default function CorporatePage() {
  return (
    <main>
      <CorporateHero />
      <RolloutPhases />
      <TeamTraining />
      <ConsultationCta />
    </main>
  );
}
