"use client";

import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { FEATURES } from "@/lib/constants";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Features() {
  const ref = useScrollReveal();

  return (
    <section id="features" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          title="AFTERNOTEの特徴"
          subtitle="シンプルだけど、しっかり役立つ。AFTERNOTEの特徴をご紹介します。"
        />
        <div ref={ref} className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <Card key={feature.title} className="reveal text-center">
              <FeatureIcon name={feature.icon} />
              <h3 className="mt-4 text-lg font-bold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
