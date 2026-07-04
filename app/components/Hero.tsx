import LogoMark from "./LogoMark";

const menu = [
  { label: "Story", href: "#story" },
  { label: "Releases", href: "#releases" },
];

export default function Hero() {
  return (
    <header className="flex min-h-screen flex-col overflow-hidden">
      {/* Giant edge-to-edge wordmark */}
      <div className="px-1 pt-2 md:px-2">
        <h1 aria-label="Boulevard">
          <svg
            viewBox="0 0 1000 170"
            className="block h-auto w-full"
            role="img"
            aria-hidden="true"
          >
            <text
              x="500"
              y="164"
              textAnchor="middle"
              textLength="998"
              lengthAdjust="spacingAndGlyphs"
              fill="var(--color-gold)"
              style={{
                fontFamily: "var(--font-anton), sans-serif",
                fontSize: "225px",
                letterSpacing: "-0.01em",
              }}
            >
              BOULEVARD
            </text>
          </svg>
        </h1>

        {/* Small metadata row under the wordmark */}
        <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.25em] text-ash md:text-[10px]">
          <span>Soul</span>
          <span className="hidden sm:inline">Deep House</span>
          <span className="sm:hidden">House</span>
          <span>R&amp;B</span>
        </div>
      </div>

      {/* Menu on the left, tagline on the right */}
      <div className="mt-16 flex flex-col gap-12 px-4 md:mt-24 md:flex-row md:items-start md:justify-between md:px-6">
        <div className="flex items-center gap-5">
          <LogoMark className="h-11 w-11 shrink-0" />
          <nav className="flex flex-wrap gap-2">
            {menu.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full bg-gold px-5 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-bone"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="max-w-md text-3xl font-light leading-tight text-bone md:text-right md:text-4xl">
          NEO Soul.
        </p>
      </div>

      {/* Vintage tape-cover label pinned to the bottom */}
      <div className="mt-auto px-4 pb-4 pt-24 md:px-6">
        <div className="border-2 border-gold/80">
          {/* Inner outline, like old rounded label frames */}
          <div className="m-1 border border-gold/30">
            {/* Top row: boxed logo + badges on the left, big type on the right */}
            <div className="flex items-end justify-between gap-6 px-4 pb-4 pt-4 md:px-7 md:pb-5 md:pt-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="border-2 border-gold px-3 py-1.5">
                    <span className="font-display text-lg leading-none text-gold md:text-2xl">
                      BLVD
                    </span>
                  </div>
                  <span className="bg-gold px-2 py-1 font-mono text-[9px] font-medium lowercase italic tracking-wide text-ink md:text-[10px]">
                    hi-fi stereo
                  </span>
                </div>
                <p className="hidden font-mono text-[8px] uppercase leading-relaxed tracking-[0.2em] text-ash md:block">
                  Manufactured by Boulevard Music.
                  <br />
                  Leaders in soul, electronics and leisure.
                </p>
              </div>

              <div className="text-right">
                <p className="font-display text-5xl uppercase leading-[0.9] text-gold md:text-7xl">
                  C90
                </p>
                <p className="mt-1 font-display text-lg uppercase leading-none tracking-wide text-ash md:text-2xl">
                  Soul Cassette
                </p>
              </div>
            </div>

            {/* Stripe band across the label */}
            <div aria-hidden="true">
              <div className="h-1 bg-gold-dim/60" />
              <div className="h-1.5 bg-gold-dim" />
              <div className="h-3 bg-gold md:h-4" />
              <div className="h-1.5 bg-gold-dim" />
              <div className="h-1 bg-gold-dim/60" />
            </div>

            {/* Bottom row of small print */}
            <div className="flex items-center justify-between gap-4 px-4 py-3 font-mono text-[8px] uppercase tracking-[0.2em] text-ash md:px-7 md:text-[9px]">
              <span>Low Noise</span>
              <span className="hidden sm:inline">2 x 45 min · 132 m</span>
              <span className="hidden md:inline">
                Whitehouse / Pescott — unrecorded
              </span>
              <span>Side A</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
