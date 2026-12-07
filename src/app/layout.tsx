import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import { LINKEDIN, SITE_URL, certs, education, person, skills } from "@/content/resume";
import "./globals.css";

// next/font downloads at build time and self-hosts: no runtime request to Google.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

const description =
  "Dhrumil Solanki: application security consultant at KPMG India. Web and API penetration testing, OWASP Top 10, red teaming. CEH, CNSP, CAP.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${person.name}, application security`, template: `%s | ${person.name}` },
  description,
  authors: [{ name: person.name }],
  alternates: { canonical: "/" },
  openGraph: { type: "profile", title: person.name, description, url: "/", siteName: person.name },
  twitter: { card: "summary_large_image", title: person.name, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = { themeColor: "#0e1726", colorScheme: "dark" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: "Associate Consultant, Application Security",
    worksFor: { "@type": "Organization", name: "KPMG India" },
    alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
    knowsAbout: skills.flatMap((s) => s.items).slice(0, 15),
    hasCredential: certs.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c.name })),
    url: SITE_URL,
    sameAs: [LINKEDIN],
  };

  return (
    <html lang="en" className={`${bricolage.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          nonce={nonce}
          // JSON.stringify output with "<" escaped cannot break out of the script element.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
