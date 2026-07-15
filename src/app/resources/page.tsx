import Link from "next/link";
import { CTAButton } from "@/components/CTAButton";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { resources } from "@/data/site";

export default function ResourcesPage() {
  return (
    <PageShell>
      <section className="bg-white px-5 py-20 text-center sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Resources"
          title="Workplace SaaS insights from Nextune"
          description="Placeholder articles for visitor management, workplace security, compliance, and product strategy."
          center
        />
      </section>
      <section className="page-band bg-[#f8fafc]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-6 lg:grid-cols-3 lg:px-8">
          {resources.map((resource) => (
            <Link
              key={resource.title}
              href="/resources"
              className="group rounded-2xl border border-[#e4ebf5] bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-1 hover:border-[#b9c4ff]"
            >
              <div className="mb-8 h-40 rounded-2xl bg-[linear-gradient(135deg,#eef6ff,#ffffff_45%,#dff8ff)] p-5">
                <div className="h-full rounded-xl border border-white/80 bg-white/70 shadow-inner" />
              </div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#4f5cf6]">
                {resource.category}
              </p>
              <h2 className="mt-4 text-xl font-black text-[#10141d] group-hover:text-[#3348e9]">
                {resource.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#5c6678]">{resource.description}</p>
              <p className="mt-6 text-sm font-black text-[#4f5cf6]">Read article</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="px-5 py-16 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-[28px] bg-white p-10 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
          <h2 className="text-3xl font-black text-[#10141d]">Need product documentation?</h2>
          <p className="mt-4 text-[#5c6678]">
            Documentation and FAQs are available from the footer for demo navigation.
          </p>
          <CTAButton href="/documentation" variant="secondary" className="mt-7">
            View Documentation
          </CTAButton>
        </div>
      </section>
    </PageShell>
  );
}
