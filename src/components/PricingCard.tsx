import { CTAButton } from "./CTAButton";

type PricingCardProps = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export function PricingCard({
  name,
  price,
  cadence,
  description,
  features,
  highlighted = false,
}: PricingCardProps) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-2xl border p-6 shadow-[0_18px_45px_rgba(15,23,42,0.07)] transition duration-200 hover:-translate-y-1 ${
        highlighted
          ? "border-[#4f5cf6] bg-[#10141d] text-white"
          : "border-[#e3eaf4] bg-white text-[#10141d]"
      }`}
    >
      {highlighted ? (
        <span className="absolute right-5 top-5 rounded-full bg-[#00c6d8] px-3 py-1 text-xs font-extrabold text-[#071116]">
          Popular
        </span>
      ) : null}
      <h3 className="text-xl font-extrabold">{name}</h3>
      <div className="mt-5 flex items-end gap-1">
        <span className="text-4xl font-black tracking-tight">{price}</span>
        <span className={`pb-1 text-sm ${highlighted ? "text-[#c9d2e8]" : "text-[#697386]"}`}>
          {cadence}
        </span>
      </div>
      <p className={`mt-4 min-h-14 text-sm leading-6 ${highlighted ? "text-[#d9e1f2]" : "text-[#5c6678]"}`}>
        {description}
      </p>
      <ul className="mt-6 space-y-3 text-sm">
        {features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <span className={highlighted ? "text-[#00c6d8]" : "text-[#4f5cf6]"}>+</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <CTAButton
        href="/contact"
        variant={highlighted ? "primary" : "secondary"}
        className="mt-8 w-full"
      >
        Start Free Trial
      </CTAButton>
    </article>
  );
}
