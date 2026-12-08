"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/button";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;
const SCROLL_CUE_LOOP = {
  duration: 1.6,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

export default function Hero() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="section-shell relative z-10 flex min-h-[100svh] flex-col justify-center pt-28 pb-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: HERO_EASE }}
          className="max-w-xl"
        >
          <p className="section-kicker mb-4">{site.location}</p>
          <h1 className="display-title text-5xl leading-[0.92] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            {site.name}
          </h1>
          <p className="mt-6 max-w-md border-l-2 border-primary pl-4 text-base font-medium leading-relaxed text-foreground/90 md:text-lg">
            {site.roleLine}
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
            {site.heroSupport}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-none bg-primary px-7 text-primary-foreground shadow-[0_0_28px_-6px_hsl(26_62%_56%/0.55)] hover:bg-primary/90"
            >
              <Link href="#work">
                View work
                <ArrowDownRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-none border-foreground/30 bg-transparent hover:border-primary/50 hover:bg-foreground/5"
            >
              <Link href="#contact">Get in touch</Link>
            </Button>
          </div>
        </motion.div>

        {!reduceMotion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 md:left-auto md:right-8 md:translate-x-0"
          >
            <p className="font-display text-xs font-semibold tracking-[0.18em] text-muted-foreground">
              SCROLL
            </p>
            <motion.span
              animate={{ y: [0, 6, 0], opacity: [0.45, 1, 0.45] }}
              transition={SCROLL_CUE_LOOP}
              className="text-primary"
            >
              <ArrowDown className="h-4 w-4" strokeWidth={2.25} />
            </motion.span>
          </motion.div>
        )}
      </div>
    </section>
  );
}
