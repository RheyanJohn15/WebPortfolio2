"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site, skillGroups, skillsFromWork } from "@/data/site";
import { getSkillIcon } from "@/lib/icons";
import { Badge } from "@/components/ui/badge";
import { TechMarquee } from "@/Components/tech-marquee";

export default function SkillsFromWork() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-border bg-card/65 backdrop-blur-md"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-mesh opacity-30" />
      <div className="section-shell relative">
        <div className="mb-10 max-w-2xl md:mb-12">
          <p className="section-kicker mb-4">Technical expertise</p>
          <h2 className="display-title text-4xl md:text-5xl lg:text-6xl">
            Capabilities forged in delivery
          </h2>
          <p className="mt-4 text-muted-foreground">{site.levelingUp}</p>
        </div>
      </div>

      <TechMarquee />

      <div className="section-shell relative pt-12 md:pt-16">
        <ul className="mb-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <li key={group.title}>
              <h3 className="font-display text-lg font-bold tracking-tight">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const Icon = getSkillIcon(item.icon);
                  return (
                    <li key={item.name}>
                      <Badge
                        variant="outline"
                        className="gap-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider"
                      >
                        <Icon size={12} />
                        {item.name}
                      </Badge>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>

        <p className="section-kicker mb-6">From the work</p>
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
