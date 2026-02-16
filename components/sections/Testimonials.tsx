"use client";

import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill={i < rating ? "var(--primary)" : "var(--neutral-300)"}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M8 1.5L9.79 5.13L13.8 5.72L10.9 8.53L11.58 12.52L8 10.63L4.42 12.52L5.1 8.53L2.2 5.72L6.21 5.13L8 1.5Z" />
        </svg>
      ))}
    </div>
  );
}

function Avatar({ name }: { name: string }) {
  const initial = name.charAt(0);
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-dark text-sm font-bold text-white shadow-sm">
      {initial}
    </div>
  );
}

export function Testimonials() {
  const ref = useScrollReveal();

  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          title="お客様の声"
          subtitle="AFTERNOTEを使っている方々の感想をご紹介します。"
        />
        <div ref={ref} className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <Card key={testimonial.name} className="reveal">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-4xl font-serif leading-none text-primary/30">&ldquo;</p>
                <StarRating rating={testimonial.rating} />
              </div>
              <p className="leading-relaxed text-neutral-700">
                {testimonial.quote}
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-neutral-200 pt-4">
                <Avatar name={testimonial.name} />
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-neutral-500">{testimonial.title}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
