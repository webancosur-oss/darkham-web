import type { Metadata } from "next";

import AboutSection from "@/components/AboutSection/AboutSection";
import Hero from "@/components/Hero/Hero";
import PlansSection from "@/components/Plansection/PlansSection";
import PurposeSection from "@/components/PurposeSection/PurposeSection";
import MissionVisionSection from "@/components/MissionVisionSection/MissionVisionSection";
import ValuesSection from "@/components/ValuesSection/ValuesSection";
import LocationSection from "@/components/LocationSection/LocationSection";
import FloatingActions from "@/components/FloatingActionButton/FloatingActions";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <FloatingActions />
      <Hero />
      <AboutSection />
      <PurposeSection />
      <MissionVisionSection />
      <ValuesSection />
      <LocationSection />
      <PlansSection />
    </main>
  );
}