import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { HowToUse } from "@/components/sections/HowToUse";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { SectionDivider } from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <SectionDivider color="var(--neutral-100)" />
      <HowToUse />
      <SectionDivider color="var(--neutral-100)" flip />
      <Testimonials />
      <SectionDivider color="var(--neutral-100)" />
      <Pricing />
      <SectionDivider color="var(--neutral-100)" flip />
      <FAQ />
    </main>
  );
}
