import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export default function RefundPolicyPage() {
  return (
    <PageShell>
      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Refunds"
          title="Refund Policy"
          description="Placeholder refund policy content for the Nextune Technologies client demo."
          center
        />
      </section>
    </PageShell>
  );
}
