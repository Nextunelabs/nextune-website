import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

const faqs = [
  ["Is there a free trial?", "Yes, Visitor Pro includes a 14-day free trial for demo positioning."],
  ["Do you support badge printing?", "Yes, badge printing is included and can be tailored by plan."],
  ["Can enterprises integrate APIs?", "Enterprise plans include API and integration support."],
];

export default function FAQsPage() {
  return (
    <PageShell>
      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="FAQs"
            title="Common Visitor Pro questions"
            description="Quick answers for client demo conversations."
            center
          />
          <div className="mt-10 space-y-4">
            {faqs.map(([question, answer]) => (
              <div key={question} className="rounded-2xl border border-[#e4ebf5] bg-[#f8fafc] p-6">
                <h2 className="font-black text-[#10141d]">{question}</h2>
                <p className="mt-2 text-[#5c6678]">{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
