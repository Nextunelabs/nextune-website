import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export default function PartnersPage() {
  return (
    <PageShell>
      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Partners"
          title="Partner with Nextune Technologies"
          description="Nextune works with implementation, cloud, and workplace technology partners to deliver secure SaaS solutions."
          center
        />
      </section>
    </PageShell>
  );
}
