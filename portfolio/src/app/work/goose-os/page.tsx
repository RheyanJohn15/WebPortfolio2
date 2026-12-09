import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/Components/case-study";
import { getCaseStudy } from "@/data/case-studies";

export const metadata: Metadata = {
  title: "Goose OS",
  description:
    "Contractor operating system (Nest) — day ops, pipeline, numbers, and team cadence on React + tRPC. Case study in progress.",
};

export default function GooseOsPage() {
  const study = getCaseStudy("goose-os");
  if (!study) notFound();

  return (
    <main className="min-h-screen bg-forge text-foreground">
      <div className="section-shell pt-28">
        <CaseStudyView study={study} />
      </div>
    </main>
  );
}
