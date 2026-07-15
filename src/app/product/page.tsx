import { CTAButton } from "@/components/CTAButton";
import { DashboardMockup } from "@/components/DashboardMockup";
import { FeatureCard } from "@/components/FeatureCard";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { useCases, visitorFeatures } from "@/data/site";

export default function ProductPage() {
  return (
    <PageShell>
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-6 lg:grid-cols-[0.9fr_1fr] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.26em] text-[#4f5cf6]">Visitor Pro</p>
            <h1 className="mt-4 text-5xl font-black tracking-tight text-[#10141d] sm:text-6xl">
              Intelligent visitor management for modern workplaces
            </h1>
            <p className="mt-6 text-lg leading-8 text-[#5c6678]">
              Visitor Pro helps front-desk, security, and facility teams digitize check-ins,
              pre-register guests, print badges, and notify hosts from a single SaaS platform.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="/contact">Start Free Trial</CTAButton>
              <CTAButton href="/contact" variant="secondary">
                Book Demo
              </CTAButton>
            </div>
          </div>
          <DashboardMockup />
        </div>
      </section>

      <section className="page-band bg-[#f8fafc]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Features"
            title="Everything your lobby team needs"
            description="A focused feature set designed for speed, security, and repeatable front-desk operations."
            center
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visitorFeatures.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-band bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <SectionHeading
            eyebrow="Use cases"
            title="Made for workplaces with real visitor flow"
            description="Deploy Visitor Pro across single-site offices or multi-location operations."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {useCases.map((useCase) => (
              <div
                key={useCase}
                className="rounded-2xl border border-[#e4ebf5] bg-[#f8fafc] p-5 text-lg font-extrabold text-[#172033]"
              >
                {useCase}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-band bg-[#10141d] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.26em] text-[#00c6d8]">Security</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              Secure identity and cloud-grade protection
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#d9e1f2]">
              Visitor Pro is designed around enterprise-ready identity, encrypted data flows,
              permissioned access, and clear visitor audit records.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Keycloak identity", "Encrypted records", "Role-based access", "Audit-ready logs"].map(
              (item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/7 p-5">
                  <p className="text-lg font-black">{item}</p>
                  <p className="mt-2 text-sm leading-6 text-[#b9c7dd]">
                    Built for operational control and compliance-focused teams.
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="page-band bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-[28px] border border-[#dfe7f3] bg-[#f8fafc] p-6 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <SectionHeading
                eyebrow="Dashboard"
                title="A clean command center for every visit"
                description="Monitor check-ins, registration status, host notifications, and security queues from a professional dashboard experience."
              />
              <DashboardMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[28px] bg-[#10141d] px-6 py-12 text-center text-white sm:px-10">
          <h2 className="text-3xl font-black sm:text-5xl">Digitize your visitor operations</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#d9e1f2]">
            Try Visitor Pro free for 14 days or book a guided walkthrough with the Nextune team.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <CTAButton href="/contact">Start Free Trial</CTAButton>
            <CTAButton href="/contact" variant="secondary">
              Book Demo
            </CTAButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
