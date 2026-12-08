"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site, skillsFromWork } from "@/data/site";
import { Badge } from "@/components/ui/badge";

export default function SkillsFromWork() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-border bg-card/65 backdrop-blur-md"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-mesh opacity-30" />
      <div className="section-shell relative">
        <div className="mb-14 max-w-2xl md:mb-20">
          <p className="section-kicker mb-4">Skills from the work</p>
          <h2 className="display-title text-4xl md:text-5xl lg:text-6xl">
            Capabilities forged in delivery
          </h2>
          <p className="mt-4 text-muted-foreground">{site.levelingUp}</p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {skillsFromWork.map((group, index) => (
            <motion.li
              key={group.title}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="bg-background/70 p-6 ring-1 ring-border backdrop-blur-sm"
            >
              <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">
                {group.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">From {group.from}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge
                      variant="secondary"
                      className="rounded-none bg-secondary text-secondary-foreground"
                    >
                      {item}
                    </Badge>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
