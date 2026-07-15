type FeatureCardProps = {
  title: string;
  description: string;
};

export function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <article className="group rounded-2xl border border-[#e4ebf5] bg-white p-6 shadow-[0_14px_40px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-1 hover:border-[#b9c4ff] hover:shadow-[0_22px_48px_rgba(15,23,42,0.1)]">
      <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-[#eef6ff] text-sm font-black text-[#4f5cf6] ring-1 ring-[#dbe7ff] transition group-hover:bg-[#4f5cf6] group-hover:text-white">
        {title
          .split(" ")
          .map((word) => word[0])
          .join("")
          .slice(0, 2)}
      </div>
      <h3 className="text-lg font-extrabold text-[#10141d]">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-[#5c6678]">{description}</p>
    </article>
  );
}
