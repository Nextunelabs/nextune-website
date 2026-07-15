import Link from "next/link";
import { CTAButton } from "@/components/CTAButton";
import { DashboardMockup } from "@/components/DashboardMockup";
import { FeatureCard } from "@/components/FeatureCard";
import { PageShell } from "@/components/PageShell";
import { PricingCard } from "@/components/PricingCard";
import { SectionHeading } from "@/components/SectionHeading";
import { TestimonialCard } from "@/components/TestimonialCard";
import { pricingPlans, resources, visitorFeatures, whyChoose } from "@/data/site";

export default function Home() {
  return (
    <PageShell>
      <section className="overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f3f8ff_100%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-24">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-[#4f5cf6]">
              Nextune Technologies Pvt Ltd
            </p>
            <h1 className="mt-5 max-w-4xl text-5xl font-black tracking-tight text-[#10141d] sm:text-6xl lg:text-7xl">
              Tuning the Future of Workplace Management
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5c6678] sm:text-xl">
              Nextune Technologies builds AI-powered SaaS solutions that simplify operations,
              enhance security, and connect workplaces intelligently.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="/contact">Start Free Trial</CTAButton>
              <CTAButton href="/product" variant="secondary">
                Learn More About Visitor Pro
              </CTAButton>
            </div>
          </div>
          <DashboardMockup />
        </div>
      </section>

      <section className="page-band bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="First SaaS product"
                title="Introducing Visitor Pro"
                description="Manage visitors, enhance security, and digitize your front-desk experience with an intelligent visitor management platform built for modern workplaces."
              />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CTAButton href="/pricing">See Plans</CTAButton>
                <CTAButton href="/contact" variant="secondary">
                  Book Demo
                </CTAButton>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {visitorFeatures.map((feature) => (
                <FeatureCard key={feature.title} {...feature} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-band bg-[#f8fafc]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Nextune"
            title="Why Choose Nextune Technologies"
            description="A product-first SaaS team combining security, cloud scale, and intelligent automation."
            center
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-band bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Simple pricing"
              title="Plans that scale with your workplace"
              description="Start lean, upgrade as teams and check-ins grow, or build a tailored enterprise rollout."
            />
            <CTAButton href="/pricing" variant="secondary">
              View All Plans
            </CTAButton>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-band bg-[#f8fafc]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Trusted workflows"
                title="Built for teams that need a calmer front desk"
                description="Placeholder client stories and logos for demo presentation."
              />
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {["SmartWay", "NorthPeak", "Clario", "WorkGrid", "AsterOne", "UrbanHub"].map(
                  (logo) => (
                    <div
                      key={logo}
                      className="rounded-2xl border border-[#e4ebf5] bg-white px-4 py-4 text-center text-sm font-black text-[#697386] shadow-sm"
                    >
                      {logo}
                    </div>
                  ),
                )}
              </div>
            </div>
            <TestimonialCard
              quote="Visitor Pro streamlined our front desk operations. Setup took minutes!"
              author="Facility Manager, SmartWay Group"
            />
          </div>
        </div>
      </section>

      <section className="page-band bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Resources"
              title="Insights for smarter workplace operations"
              description="Practical reads on visitor management, compliance, and connected workplace SaaS."
            />
            <CTAButton href="/resources" variant="secondary">
              Explore Resources
            </CTAButton>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {resources.map((resource) => (
              <Link
                key={resource.title}
                href="/resources"
                className="rounded-2xl border border-[#e4ebf5] bg-white p-6 shadow-[0_16px_42px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-1 hover:border-[#b9c4ff]"
              >
                <p className="text-xs font-black uppercase tracking-[0.22em] text-[#4f5cf6]">
                  {resource.category}
                </p>
                <h3 className="mt-4 text-xl font-black text-[#10141d]">{resource.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5c6678]">{resource.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#10141d] px-6 py-12 text-center text-white shadow-[0_28px_90px_rgba(15,23,42,0.18)] sm:px-10">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-[#00c6d8]">Start today</p>
          <h2 className="mt-4 text-3xl font-black sm:text-5xl">Ready to modernize your workplace?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#d9e1f2]">
            Start your 14-day free trial of Visitor Pro today - no credit card required.
          </p>
          <CTAButton href="/contact" className="mt-8">
            Start Free Trial
          </CTAButton>
        </div>
      </section>
    </PageShell>
  );
}
