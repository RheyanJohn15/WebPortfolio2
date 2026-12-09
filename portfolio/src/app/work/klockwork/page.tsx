import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/Components/case-study";
import { getCaseStudy } from "@/data/case-studies";

export const metadata: Metadata = {
  title: "Klockwork",
  description:
    "Philippine-first time tracking and invoicing — Solo and organization workspaces from timer to paid invoice. Case study in progress.",
};

export default function KlockworkPage() {
  const study = getCaseStudy("klockwork");
  if (!study) notFound();

  return (
    <main className="min-h-screen bg-forge text-foreground">
      <div className="section-shell pt-28">
        <CaseStudyView study={study} />
      </div>
    </main>
  );
}
