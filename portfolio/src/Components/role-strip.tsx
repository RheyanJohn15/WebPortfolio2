"use client";

import Image from "next/image";
import { experience } from "@/data/site";

export default function RoleStrip() {
  const roles = experience.filter((item) => item.currentFocus);

  return (
    <section className="forge-edge overflow-hidden border-y border-border bg-card/70 backdrop-blur-md">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_40%,hsl(26_62%_56%/0.07)_50%,transparent_60%)]"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-10 md:px-8 md:py-12">
        <p className="section-kicker mb-6">Now shipping</p>
        <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
          {roles.map((role) => (
            <li key={role.id} className="flex items-start gap-4">
              {role.logo && (
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-background p-2 ring-1 ring-border">
                  <Image
                    src={role.logo}
                    alt=""
                    width={28}
                    height={28}
                    className="h-full w-full object-contain"
                  />
                </span>
              )}
              <div>
                <p className="font-display text-lg font-bold leading-tight tracking-tight">
                  {role.role}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {role.company}
                </p>
                <p className="mt-1 font-mono text-[11px] text-primary">{role.dates}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
