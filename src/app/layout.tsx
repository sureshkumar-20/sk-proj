import type { Metadata, Viewport } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import GrainOverlay from "@/components/GrainOverlay";
import CustomCursor from "@/components/CustomCursor";

const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cineedit-portfolio.vercel.app"),
  title: "Senthil — Video Editor & Motion Storyteller",
  description:
    "Cinematic portfolio of a professional video editor. Five project collections spanning corporate film, advertisement, installation documentation and education campaigns.",
  keywords: [
    "video editor portfolio",
    "video editing",
    "advertisement editing",
    "corporate video",
    "motion storyteller",
  ],
  openGraph: {
    title: "Senthil — Video Editor & Motion Storyteller",
    description:
      "A cinematic, streaming-platform-style portfolio showcasing five curated video collections.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} bg-ink text-bone font-body antialiased selection:bg-amber selection:text-ink`}
      >
        <SmoothScroll>
          <CustomCursor />
          <GrainOverlay />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
