type TestimonialCardProps = {
  quote: string;
  author: string;
};

export function TestimonialCard({ quote, author }: TestimonialCardProps) {
  return (
    <article className="rounded-2xl border border-[#e4ebf5] bg-white p-7 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
      <div className="mb-5 text-sm font-black uppercase tracking-[0.22em] text-[#4f5cf6]" aria-hidden>
        5.0 rating
      </div>
      <p className="text-lg font-semibold leading-8 text-[#172033]">&quot;{quote}&quot;</p>
      <p className="mt-5 text-sm font-bold text-[#697386]">{author}</p>
    </article>
  );
}
