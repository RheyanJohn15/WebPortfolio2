"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { workItems } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function SelectedWork() {
  const reduceMotion = useReducedMotion();
  const featured = workItems.filter((item) => item.featured);

  return (
    <section
      id="work"
      className="relative overflow-hidden border-t border-border bg-background/55 backdrop-blur-sm"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="section-shell">
        <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="section-kicker mb-4">Selected work</p>
            <h2 className="display-title text-4xl md:text-5xl lg:text-6xl">
              Built in production
            </h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              Real systems, real operators — and the skills each build forced me to earn.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            className="rounded-none border-primary/40 text-primary hover:bg-primary/10"
          >
            <Link href="/work">
              All work
              <ArrowUpRight />
            </Link>
          </Button>
        </div>

        <ul className="space-y-6">
          {featured.map((item, index) => {
            const href = item.href ?? item.externalUrl;
            const external = Boolean(item.externalUrl && !item.href);
            const content = (
              <motion.article
                initial={reduceMotion ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                className="group relative grid overflow-hidden bg-card ring-1 ring-border transition-colors hover:ring-primary/50 md:grid-cols-[minmax(0,220px)_1fr]"
              >
                <div className="relative flex min-h-[160px] items-center justify-center bg-[radial-gradient(circle_at_30%_20%,hsl(26_62%_56%/0.2),transparent_55%)] p-8">
                  {(item.logo || item.image) && (
                    <Image
                      src={item.logo ?? item.image!}
                      alt=""
                      width={72}
                      height={72}
                      className="h-16 w-16 object-contain md:h-20 md:w-20"
                    />
                  )}
                  <span className="absolute left-4 top-4 font-display text-3xl font-bold text-foreground/10">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-col justify-center p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold tracking-tight transition-colors group-hover:text-primary md:text-3xl">
                      {item.title}
                    </h3>
                    <ArrowUpRight className="mt-1 shrink-0 text-primary opacity-50 group-hover:opacity-100" />
                  </div>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/85 md:text-base">
                    {item.outcome ?? item.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.tech.map((tech) => (
                      <li key={tech}>
                        <Badge
                          variant="outline"
                          className="rounded-none border-border bg-background/40"
                        >
                          {tech}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 border-t border-border pt-4">
                    <p className="mb-2 text-xs font-semibold tracking-wide text-primary">
                      Skills gained
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {item.skillsGained.map((skill) => (
                        <li key={skill}>
                          <Badge
                            variant="accent"
                            className="rounded-none bg-primary/15 text-primary"
                          >
                            {skill}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            );

            return (
              <li key={item.id}>
                {href ? (
                  external ? (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {content}
                    </a>
                  ) : (
                    <Link href={href}>{content}</Link>
                  )
                ) : (
                  content
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
