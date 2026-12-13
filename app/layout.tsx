import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "@/styles/globals.css";
import { profileData } from "@/data/profile";
import { getSiteUrl } from "@/lib/utils";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SpotlightBackground } from "@/components/ui/SpotlightBackground";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profileData.shortName} | Data Analytics, AI & Web Portfolio`,
    template: `%s | ${profileData.shortName}`,
  },
  description:
    "Portfolio of Karuturi Sree Lakshmi Sowmya — Data Analytics, Data Science, Generative AI, Agentic AI, Python, SQL, Power BI, and Web Technologies.",
  keywords: [
    "Karuturi Sree Lakshmi Sowmya",
    "Sowmya Karuturi",
    "Data Analytics Portfolio",
    "Generative AI",
    "Agentic AI",
    "Python",
    "SQL",
    "Power BI",
    "Tableau",
    "MySQL",
  ],
  authors: [{ name: profileData.name }],
  creator: profileData.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${profileData.shortName} | Data Analytics & AI Developer`,
    description:
      "Explore projects, data analytics workflows, Power BI dashboards, Generative AI initiatives, and experience of Karuturi Sree Lakshmi Sowmya.",
    siteName: `${profileData.shortName} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.shortName} | Data Analytics & AI Developer`,
    description:
      "Data Analytics, Data Science, Generative AI, Agentic AI, Python, SQL, and Power BI portfolio.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#080808] text-slate-50 antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <SpotlightBackground />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
