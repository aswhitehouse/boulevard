export default function SectionHeading({
  kicker,
  title,
}: {
  kicker: string;
  title: string;
}) {
  return (
    <div className="mb-14 md:mb-20">
      <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.3em] text-ash">
        {kicker}
      </p>
      <h2 className="font-display text-6xl uppercase leading-none text-gold md:text-8xl">
        {title}
      </h2>
    </div>
  );
}
