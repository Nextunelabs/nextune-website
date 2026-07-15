import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export default function DocumentationPage() {
  return (
    <PageShell>
      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Documentation"
          title="Visitor Pro Documentation"
          description="Setup guides, integration references, and admin documentation will be published here."
          center
        />
      </section>
    </PageShell>
  );
}
