import { CTAButton } from "@/components/CTAButton";
import { PageShell } from "@/components/PageShell";
import { PricingCard } from "@/components/PricingCard";
import { SectionHeading } from "@/components/SectionHeading";
import { pricingPlans } from "@/data/site";

const rows = [
  ["Monthly check-ins", "1,000", "5,000", "Custom"],
  ["Pre-registration", "Limited", "Included", "Included"],
  ["Badge printing", "Basic", "Advanced", "Custom templates"],
  ["Notifications", "Email", "Email + SMS-ready", "Custom integrations"],
  ["API access", "No", "No", "Yes"],
  ["Support", "Email", "Priority", "Dedicated"],
];

export default function PricingPage() {
  return (
    <PageShell>
      <section className="bg-white px-5 py-20 text-center sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Clear Visitor Pro plans for every workplace"
          description="Start with essential visitor workflows, unlock full front-desk automation, or tailor the platform for enterprise operations."
          center
        />
      </section>
      <section className="bg-[#f8fafc] px-5 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </section>
      <section className="page-band bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Compare"
            title="Plan comparison"
            description="A presentation-ready overview of the core differences between Starter, Pro, and Enterprise."
          />
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#e4ebf5] bg-white shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-[#10141d] text-white">
                  <tr>
                    <th className="px-6 py-5 font-black">Feature</th>
                    <th className="px-6 py-5 font-black">Starter</th>
                    <th className="px-6 py-5 font-black">Pro</th>
                    <th className="px-6 py-5 font-black">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row[0]} className="border-t border-[#edf2f7]">
                      {row.map((cell, index) => (
                        <td
                          key={cell}
                          className={`px-6 py-5 ${index === 0 ? "font-black text-[#10141d]" : "font-semibold text-[#5c6678]"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-10 text-center">
            <CTAButton href="/contact">Start Free Trial</CTAButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
