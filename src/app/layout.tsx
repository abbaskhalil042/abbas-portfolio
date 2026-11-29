import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Providers } from "@/components/Providers";
import { allTech } from "@/lib/stack";
import { achievement, site, socials } from "@/lib/site";
import "./globals.css";

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-display",
  display: "swap",
});

const hand = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-hand",
  display: "swap",
  preload: false,
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});


const title = `${site.name} | Full-Stack Developer in Gurugram (React, Next.js, GenAI)`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  keywords: [
    "Abbas Khalil",
    "Abbas Khalil portfolio",
    "Full-Stack Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Full-Stack Developer Gurugram",
    "Frontend Developer India",
    "TypeScript",
    "Node.js",
    "Python",
    "Generative AI",
    "LangChain",
    "RAG",
    "OpenAI",
    "MERN",
    "Ekaleido",
  ],
  alternates: { canonical: "/" },
  formatDetection: { email: false, telephone: false, address: false },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_IN",
    firstName: "Abbas",
    lastName: "Khalil",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@abbas_042",
    site: "@abbas_042",
    title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F3EF" },
    { media: "(prefers-color-scheme: dark)", color: "#F6F3EF" },
  ],
};

const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  givenName: "Abbas",
  familyName: "Khalil",
  jobTitle: site.role,
  description: site.description,
  url: site.url,
  image: `${site.url}/opengraph-image`,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressRegion: "Haryana", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "Ekaleido", url: "https://ekaleido.co" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Chandigarh University" },
    { "@type": "CollegeOrUniversity", name: "International School of Management, Patna" },
  ],
  award: `${achievement.rank} of ${achievement.of}, ${achievement.title}`,
  knowsAbout: [...allTech.map((t) => t.name), "Generative AI", "RAG", "REST APIs"],
  sameAs: socials.map((s) => s.href),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${site.name} Portfolio`,
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: title,
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": `${site.url}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${hand.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Rough-edged ink filter used by the display wordmarks */}
        <svg width="0" height="0" className="absolute" aria-hidden>
          <filter id="rough">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="5" />
          </filter>
        </svg>
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
