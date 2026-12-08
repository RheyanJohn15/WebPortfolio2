"use client";

import { howIWorkPrinciples } from "@/data/approach";

export default function HowIWork() {
  return (
    <section
      id="how-i-work"
      className="relative overflow-hidden border-t border-border bg-background/50 backdrop-blur-sm"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(100%,48rem)] -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />
      <div className="section-shell">
        <div className="mb-14 max-w-2xl md:mb-20">
          <p className="section-kicker mb-4">How I work</p>
          <h2 className="display-title text-4xl md:text-5xl lg:text-6xl">
            Operating principles
          </h2>
        </div>

        <ol className="grid gap-0 md:grid-cols-2">
          {howIWorkPrinciples.map((principle, index) => (
            <li
              key={principle.title}
              className="border border-border bg-card/40 p-7 transition-colors hover:bg-card md:-ml-px md:-mt-px"
            >
              <span className="font-display text-4xl font-bold text-primary/40">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight md:text-2xl">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                {principle.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
