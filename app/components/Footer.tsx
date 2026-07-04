const links = [
  {
    label: "Spotify",
    href: "https://open.spotify.com/album/3FY9Ht6IKsJzhgs5b4r3OZ",
  },
  { label: "Felltone", href: "https://felltone.com/" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ash">
            Boulevard
          </p>
          <div className="flex flex-wrap gap-6 md:gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash transition-colors duration-300 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="font-mono text-[10px] text-ash/60">
            © {new Date().getFullYear()} Boulevard
          </p>
        </div>
      </div>
    </footer>
  );
}
