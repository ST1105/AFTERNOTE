"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Hero() {
  const ref = useScrollReveal();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-accent/20 to-background pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Floating decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute top-24 left-[10%] h-16 w-16 rounded-full bg-primary/10" />
        <div className="animate-float-delayed absolute top-40 right-[15%] h-10 w-10 rounded-full bg-secondary/15" />
        <div className="animate-float absolute bottom-20 left-[20%] h-8 w-8 rounded-full bg-accent/30" />
        <div className="animate-float-delayed absolute bottom-32 right-[25%] h-14 w-14 rounded-full bg-primary/8" />
      </div>

      <Container>
        <div ref={ref} className="flex flex-col items-center gap-12 md:flex-row md:gap-16">
          {/* Text */}
          <div className="reveal flex-1 text-center md:text-left">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
              買った時の気持ちが
              <br />
              振り返られるノート
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-neutral-600">
              せっかく買ったものや食べたものの思い出を残したい。
              <br className="hidden sm:block" />
              日記を書きたいけど、なかなか続かない。
              <br className="hidden sm:block" />
              AFTERNOTEなら、買ったものを友達とも共有できます。
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
              <Button href="#pricing">はじめる</Button>
              <Button href="#features" variant="outline">
                詳しく見る
              </Button>
            </div>
          </div>

          {/* SVG Illustration */}
          <div className="reveal flex flex-1 items-center justify-center">
            <div className="relative">
              <svg
                width="280"
                height="320"
                viewBox="0 0 280 320"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-lg sm:h-[360px] sm:w-[320px]"
              >
                {/* Notebook body */}
                <rect x="40" y="20" width="200" height="280" rx="12" fill="white" stroke="var(--neutral-300)" strokeWidth="2" />
                {/* Spine */}
                <rect x="40" y="20" width="24" height="280" rx="12" fill="var(--primary)" opacity="0.15" />
                <line x1="64" y1="20" x2="64" y2="300" stroke="var(--neutral-300)" strokeWidth="1" />
                {/* Lines */}
                <line x1="80" y1="70" x2="220" y2="70" stroke="var(--neutral-200)" strokeWidth="1.5" />
                <line x1="80" y1="100" x2="220" y2="100" stroke="var(--neutral-200)" strokeWidth="1.5" />
                <line x1="80" y1="130" x2="200" y2="130" stroke="var(--neutral-200)" strokeWidth="1.5" />
                <line x1="80" y1="160" x2="210" y2="160" stroke="var(--neutral-200)" strokeWidth="1.5" />
                <line x1="80" y1="190" x2="190" y2="190" stroke="var(--neutral-200)" strokeWidth="1.5" />
                <line x1="80" y1="220" x2="220" y2="220" stroke="var(--neutral-200)" strokeWidth="1.5" />
                <line x1="80" y1="250" x2="180" y2="250" stroke="var(--neutral-200)" strokeWidth="1.5" />
                {/* Handwriting-like marks */}
                <path d="M85 65C90 62 110 68 130 63C145 60 155 67 170 64" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
                <path d="M85 95C95 92 120 98 145 93" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
                <path d="M85 155C100 152 130 158 160 153" stroke="var(--secondary)" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
                {/* Pen */}
                <g transform="translate(185, 230) rotate(-35)">
                  <rect x="0" y="0" width="8" height="70" rx="2" fill="var(--primary)" />
                  <polygon points="0,70 8,70 4,82" fill="var(--primary-dark)" />
                  <rect x="0" y="0" width="8" height="12" rx="2" fill="var(--primary-dark)" />
                </g>
                {/* Bookmark ribbon */}
                <path d="M200 20V55L208 48L216 55V20" fill="var(--primary)" opacity="0.6" />
              </svg>

              {/* Floating accents around notebook */}
              <div className="animate-float-delayed absolute -top-4 -right-4 h-8 w-8 rounded-full bg-accent" />
              <div className="animate-float absolute -bottom-2 -left-6 h-6 w-6 rounded-full bg-secondary/40" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
