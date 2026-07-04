import type { Metadata } from "next";
import { Anton, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-grotesk",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plexmono",
});

export const metadata: Metadata = {
  title: "BOULEVARD — Soul · Deep House · R&B",
  description:
    "Boulevard is the soul, deep house and R&B duo of Andrew Whitehouse and David Pescott.",
  openGraph: {
    title: "BOULEVARD",
    description: "Soul · Deep House · R&B — Andrew Whitehouse & David Pescott",
    images: ["/boulevard-b.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${anton.variable} ${grotesk.variable} ${plexMono.variable} grain`}
      >
        {children}
      </body>
    </html>
  );
}
