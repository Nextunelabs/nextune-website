import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export default function AboutPage() {
  return (
    <PageShell>
      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Company"
          title="About Nextune Technologies"
          description="Nextune Technologies Pvt Ltd builds AI-powered SaaS products for workplace operations, visitor management, and secure digital experiences."
          center
        />
      </section>
    </PageShell>
  );
}
