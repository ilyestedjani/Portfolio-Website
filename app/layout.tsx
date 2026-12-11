import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import { site } from "@/data/site";

const title = `${site.name} | ${site.headline.split(" | ")[1]}`;
export const metadata: Metadata = {
  metadataBase: new URL(site.url), title, description: site.intro,
  alternates: { canonical: "/" },
  openGraph: { title, description: site.intro, type: "profile", url: "/" },
};
const ld = { "@context": "https://schema.org", "@type": "Person", name: site.name, sameAs: [site.github, site.linkedin, site.instagram], affiliation: "University of El Oued" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.theme==='light')document.documentElement.classList.add('light')}catch(e){}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        {children}
      </body>
    </html>
  );
}
