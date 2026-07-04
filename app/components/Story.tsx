import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden">
      {/* MERC faded into the background */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/merc.png"
          alt=""
          fill
          className="object-cover object-center opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/50 to-ink" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-32 md:px-6 md:py-48">
        <Reveal>
          <SectionHeading kicker="About Boulevard" title="Story" />
        </Reveal>

        <div className="grid gap-16 md:grid-cols-2">
          <Reveal>
            <p className="text-3xl font-light leading-tight text-bone md:text-4xl">
              Soul at the core. Deep house in the pulse.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-6 text-sm font-light leading-relaxed text-ash">
              <p>
                Boulevard is Andrew Whitehouse and David Pescott: a duo shaping
                records where classic soul songwriting meets the depth and
                warmth of the dancefloor.
              </p>
              <p>
                With vinyl releases on Soulstar Records and Phuture Sole
                Recordings, and remixes from the likes of Harley&amp;Muscle and
                Island Groove, their sound lives where late nights and early
                mornings meet.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold">
                    Andrew Whitehouse
                  </p>
                  <p className="mt-2 text-xs text-ash">
                    Vocals · Production · Songwriting
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold">
                    David Pescott
                  </p>
                  <p className="mt-2 text-xs text-ash">
                    Production · Songwriting · Trumpet
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
