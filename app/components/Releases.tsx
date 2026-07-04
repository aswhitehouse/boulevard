import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const releases = [
  {
    title: "On My Own",
    label: "Soulstar Records",
    catalogue: "SS016",
    image: "/releases/on-my-own.jpg",
    notes:
      "Sleepless Nights Mix · Island Groove Remix · Harley&Muscle Deep Remix · Original Vocal",
  },
  {
    title: "Free Your Mind",
    label: "Phuture Sole Recordings",
    catalogue: "PSR-008",
    image: "/releases/free-your-mind.jpg",
    notes: "12\u2033 Vinyl",
  },
];

export default function Releases() {
  return (
    <section
      id="releases"
      className="mx-auto max-w-6xl px-4 py-28 md:px-6 md:py-40"
    >
      <Reveal>
        <SectionHeading kicker="Out Now" title="Releases" />
      </Reveal>

      <div className="grid gap-14 md:grid-cols-3 md:gap-8">
        {releases.map((release, i) => (
          <Reveal key={release.title} delay={i * 120}>
            <article className="group">
              <div className="relative aspect-square overflow-hidden bg-smoke">
                <Image
                  src={release.image}
                  alt={`${release.title} — ${release.label}`}
                  fill
                  className="matte object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl uppercase text-bone">
                  {release.title}
                </h3>
                <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                  {release.catalogue}
                </p>
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-gold-dim">
                {release.label}
              </p>
              <p className="mt-3 text-xs font-light leading-relaxed text-ash">
                {release.notes}
              </p>
            </article>
          </Reveal>
        ))}

        {/* Coming soon tile */}
        <Reveal delay={240}>
          <article className="flex aspect-square flex-col items-center justify-center border border-gold/30 px-8 text-center">
            <p className="font-display text-3xl uppercase leading-none text-gold md:text-4xl">
              Coming
              <br />
              Soon
            </p>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-ash">
              New music on its way
            </p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
