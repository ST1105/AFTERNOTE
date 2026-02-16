"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { STEPS } from "@/lib/constants";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function HowToUse() {
  const ref = useScrollReveal();

  return (
    <section id="how-to-use" className="bg-neutral-100 py-16 sm:py-24">
      <Container>
        <SectionHeading
          title="使い方"
          subtitle="4つのステップで、今日から始められます。"
        />
        <div ref={ref} className="reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <div key={step.number} className="reveal relative text-center">
              {/* Connector line (desktop only, between steps) */}
              {index < STEPS.length - 1 && (
                <div className="absolute top-7 left-[calc(50%+28px)] hidden h-[2px] w-[calc(100%-56px)] border-t-2 border-dashed border-neutral-300 lg:block" />
              )}
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-dark text-xl font-bold text-white shadow-md shadow-primary/20">
                {step.number}
              </div>
              <h3 className="mt-4 text-lg font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
