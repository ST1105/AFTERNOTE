"use client";

import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRICING_PLANS } from "@/lib/constants";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mt-0.5 shrink-0 text-secondary"
    >
      <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.5 9L8 11.5L12.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Pricing() {
  const ref = useScrollReveal();

  return (
    <section id="pricing" className="bg-neutral-100 py-16 sm:py-24">
      <Container>
        <SectionHeading
          title="料金プラン"
          subtitle="シンプルな1冊で、あなたの買い物体験が変わります。"
        />
        <div ref={ref} className="reveal-stagger mx-auto grid max-w-md items-start gap-6">
          {PRICING_PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={`reveal relative flex flex-col ${
                plan.popular
                  ? "lg:scale-105 shadow-[var(--shadow-lifted)]"
                  : ""
              }`}
            >
              {plan.popular && (
                <>
                  <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-primary to-primary-light" />
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-primary-dark px-4 py-1 text-xs font-bold text-white shadow-sm">
                    人気
                  </span>
                </>
              )}
              <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-3xl font-bold text-foreground">
                  {plan.price}
                </span>
                {plan.priceNote && (
                  <span className="text-sm text-neutral-500">
                    {plan.priceNote}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-neutral-600">
                {plan.description}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-neutral-700"
                  >
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button
                  variant={plan.popular ? "primary" : "outline"}
                  className="w-full"
                >
                  {plan.ctaLabel}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
