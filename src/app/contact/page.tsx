import { CTAButton } from "@/components/CTAButton";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

const fields = ["Name", "Email", "Company", "Phone"];

export default function ContactPage() {
  return (
    <PageShell>
      <section className="bg-white px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Talk to Nextune Technologies"
              description="Start a free trial, book a Visitor Pro demo, or ask about enterprise workplace SaaS rollouts."
            />
            <div className="mt-10 space-y-5">
              <div className="rounded-2xl border border-[#e4ebf5] bg-[#f8fafc] p-5">
                <p className="text-sm font-black text-[#10141d]">Email</p>
                <p className="mt-2 text-[#5c6678]">hello@nextune.tech</p>
              </div>
              <div className="rounded-2xl border border-[#e4ebf5] bg-[#f8fafc] p-5">
                <p className="text-sm font-black text-[#10141d]">Address</p>
                <p className="mt-2 text-[#5c6678]">
                  Nextune Technologies Pvt Ltd, Business District, India
                </p>
              </div>
              <div className="flex h-56 items-center justify-center rounded-2xl border border-dashed border-[#b8c5d8] bg-[#f8fafc] text-sm font-black text-[#697386]">
                Map placeholder
              </div>
            </div>
          </div>
          <form className="rounded-[28px] border border-[#e4ebf5] bg-white p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => (
                <label key={field} className="block">
                  <span className="text-sm font-black text-[#10141d]">{field}</span>
                  <input
                    type={field === "Email" ? "email" : "text"}
                    placeholder={field}
                    className="mt-2 h-12 w-full rounded-2xl border border-[#dfe7f3] bg-[#f8fafc] px-4 text-sm font-semibold outline-none transition focus:border-[#4f5cf6] focus:bg-white focus:ring-4 focus:ring-[#4f5cf6]/10"
                  />
                </label>
              ))}
            </div>
            <label className="mt-5 block">
              <span className="text-sm font-black text-[#10141d]">Message</span>
              <textarea
                placeholder="Tell us about your workplace and visitor flow"
                rows={6}
                className="mt-2 w-full resize-none rounded-2xl border border-[#dfe7f3] bg-[#f8fafc] px-4 py-3 text-sm font-semibold outline-none transition focus:border-[#4f5cf6] focus:bg-white focus:ring-4 focus:ring-[#4f5cf6]/10"
              />
            </label>
            <CTAButton href="/contact" className="mt-6 w-full">
              Submit Inquiry
            </CTAButton>
          </form>
        </div>
      </section>
    </PageShell>
  );
}
