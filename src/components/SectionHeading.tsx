type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
};

export function SectionHeading({ eyebrow, title, description, center = false }: SectionHeadingProps) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="text-sm font-black uppercase tracking-[0.24em] text-[#4f5cf6]">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 text-3xl font-black tracking-tight text-[#10141d] sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-4 text-lg leading-8 text-[#5c6678]">{description}</p> : null}
    </div>
  );
}
