import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export default function TermsPage() {
  return (
    <PageShell>
      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Terms"
          title="Terms of Service"
          description="Placeholder terms of service content for the Nextune Technologies client demo."
          center
        />
      </section>
    </PageShell>
  );
}
