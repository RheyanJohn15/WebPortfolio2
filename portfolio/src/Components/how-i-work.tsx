import type { ReactNode } from "react";
import {
  characteristics,
  engineeringStrengths,
  howIWorkPrinciples,
} from "@/data/approach";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type SubsectionProps = {
  kicker: string;
  title: string;
  children: ReactNode;
  className?: string;
  titleClassName?: string;
};

function Subsection({
  kicker,
  title,
  children,
  className,
  titleClassName,
}: SubsectionProps) {
  return (
    <div
      className={cn(
        "mt-14 border-t border-border pt-14 md:mt-16 md:pt-16",
        className,
      )}
    >
      <p className="section-kicker mb-4">{kicker}</p>
      <h3
        className={cn(
          "display-title mb-8 text-3xl md:text-4xl",
          titleClassName,
        )}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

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

        <Subsection
          kicker="Engineering strengths"
          title="How I show up on hard problems"
          className="mt-16 md:mt-20"
        >
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {engineeringStrengths.map((item) => (
              <li key={item.title}>
                <h4 className="font-display text-lg font-bold tracking-tight">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </Subsection>

        <Subsection kicker="Working style" title="Characteristics">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {characteristics.map((item) => (
              <li
                key={item.title}
                className="border border-border bg-card/30 p-5"
              >
                <h4 className="font-display text-base font-bold tracking-tight text-primary">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </Subsection>

        <Subsection
          kicker="Beyond coding"
          title="Always leveling up"
          className="max-w-2xl"
          titleClassName="mb-4"
        >
          <p className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">
            {site.levelingUp}
          </p>
        </Subsection>
      </div>
    </section>
  );
}
