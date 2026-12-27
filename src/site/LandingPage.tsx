import { Hero } from "./sections/Hero";
import { DesignPhilosophy } from "./sections/DesignPhilosophy";
import { Differentiators } from "./sections/Differentiators";
import { ComponentShowcase } from "./sections/ComponentShowcase";
import { LivePreview } from "./sections/LivePreview";
import { UseCases } from "./sections/UseCases";
import { DeveloperExperience } from "./sections/DeveloperExperience";
import { OpenSource } from "./sections/OpenSource";
import { FinalCta } from "./sections/FinalCta";

/** Sekar UI intro landing page. */
export function LandingPage() {
  return (
    <div className="flex flex-col gap-8">
      <Hero />
      <DesignPhilosophy />
      <Differentiators />
      <ComponentShowcase />
      <LivePreview />
      <UseCases />
      <DeveloperExperience />
      <OpenSource />
      <FinalCta />
    </div>
  );
}
