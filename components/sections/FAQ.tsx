"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQ_ITEMS } from "@/lib/constants";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 text-neutral-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
    >
      <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ref = useScrollReveal();

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          title="よくある質問"
          subtitle="ご不明な点がありましたら、お気軽にお問い合わせください。"
        />
        <div ref={ref} className="mx-auto max-w-3xl space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <div
              key={index}
              className="reveal rounded-2xl border border-neutral-200 bg-white"
            >
              <button
                className="flex w-full items-center justify-between rounded-2xl px-6 py-5 text-left transition-colors hover:bg-neutral-100/50"
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
              >
                <span className="font-medium text-foreground">
                  {item.question}
                </span>
                <span className="ml-4">
                  <ChevronIcon open={openIndex === index} />
                </span>
              </button>
              <div className={`accordion-content ${openIndex === index ? "open" : ""}`}>
                <div>
                  <div className="border-t border-neutral-200 px-6 py-5">
                    <p className="leading-relaxed text-neutral-600">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
