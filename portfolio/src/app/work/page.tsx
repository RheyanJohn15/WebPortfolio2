import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/Components/page-header";
import { ProjectCover } from "@/Components/project-cover";
import { Badge } from "@/components/ui/badge";
import { workItems } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work — Klockwork, Goose OS, Tikrr ERP, Click Match, Akruals, Unioil raffle, and production client systems.",
};

export default function WorkPage() {
  const major = workItems.filter((w) => w.category === "major");
  const supporting = workItems.filter((w) => w.category === "supporting");

  return (
    <main className="min-h-screen bg-forge text-foreground">
      <div className="section-shell pt-28">
        <PageHeader
          eyebrow="Work"
          title="Selected systems"
          description="Major platforms with case studies — including products still in active development — plus supporting systems across SaaS, recruitment, retail, and internal tools."
        />

        <section className="mb-20">
          <h2 className="section-kicker mb-8">Major case studies</h2>
          <div className="space-y-0">
            {major.map((item) => (
              <Link
                key={item.id}
                href={item.href ?? "/work"}
                className="group grid gap-6 border-t border-border py-10 last:border-b sm:grid-cols-[minmax(0,240px)_1fr] sm:items-center sm:gap-8"
              >
                <ProjectCover
                  id={item.id}
                  title={item.title}
                  image={item.image}
                  logo={item.logo}
                  sizes="(min-width: 640px) 240px, 100vw"
                />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-medium tracking-tight transition-colors group-hover:text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {item.outcome ?? item.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.tech.map((t) => (
                        <li key={t}>
                          <Badge variant="outline">{t}</Badge>
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {item.skillsGained.slice(0, 4).map((skill) => (
                        <li key={skill}>
                          <Badge variant="accent">{skill}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ArrowUpRight
                    className="mt-1 shrink-0 text-primary opacity-50 group-hover:opacity-100"
                    size={20}
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="section-kicker mb-8">Supporting systems</h2>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {supporting.map((item) => (
              <li key={item.id}>
                {item.externalUrl ? (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full"
                  >
                    <WorkCard item={item} />
                  </a>
                ) : item.href ? (
                  <Link href={item.href} className="group block h-full">
                    <WorkCard item={item} />
                  </Link>
                ) : (
                  <div className="h-full">
                    <WorkCard item={item} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}

function WorkCard({
  item,
}: {
  item: (typeof workItems)[number];
}) {
  return (
    <>
      <div className="flex items-center gap-2.5">
        {item.logo && (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-border bg-card p-1.5">
            <Image
              src={item.logo}
              alt=""
              width={16}
              height={16}
              className="h-full w-full object-contain"
            />
          </span>
        )}
        <h3 className="font-display font-medium transition-colors group-hover:text-primary">
          {item.title}
        </h3>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {item.outcome ?? item.description}
      </p>
    </>
  );
}
