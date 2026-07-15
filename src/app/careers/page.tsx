import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export default function CareersPage() {
  return (
    <PageShell>
      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Careers"
          title="Build workplace SaaS with Nextune"
          description="Career openings will be listed here as the team grows. This placeholder keeps footer navigation presentation-ready."
          center
        />
      </section>
    </PageShell>
  );
}
