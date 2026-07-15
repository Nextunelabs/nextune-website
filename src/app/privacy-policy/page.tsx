import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Privacy"
          title="Privacy Policy"
          description="Placeholder privacy policy content for the Nextune Technologies client demo."
          center
        />
      </section>
    </PageShell>
  );
}
