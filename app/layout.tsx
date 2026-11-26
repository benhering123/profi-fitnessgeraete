import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Condensed, Martian_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/schema";

const plex = IBM_Plex_Sans_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

const martian = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Profi-Fitnessgeräte für Studios: Bauart, Kennwerte, Haltbarkeit",
  description:
    "Was gewerbliche Fitnessgeräte von Heimgeräten unterscheidet, welche Kennwerte ein Studio prüfen sollte und woran Sie Haltbarkeit erkennen. Jede Angabe mit Quelle und Prüfdatum.",
};

export const viewport: Viewport = {
  themeColor: "#dde4e1",
};

const NAV = [
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${plex.variable} ${martian.variable}`}>
      <body>
        <a className="skip" href="#inhalt">
          Zum Inhalt springen
        </a>
        <div className="sheet">
          <header className="issuer">
            <a className="wordmark" href="/" aria-label="profi-fitnessgeräte.de, Startseite">
              <span className="wordmark__name" translate="no">Profi-Fitnessgeräte</span>
              <span className="wordmark__dim" aria-hidden="true">
                <span className="wordmark__line" />
                <span className="wordmark__tld">.de</span>
                <span className="wordmark__line" />
              </span>
            </a>
            <p className="issuer__scope">
              Gewerbliche Fitnessgeräte im Vergleich zu Heimgeräten: Bauart, Kennwerte, Haltbarkeit.
            </p>
          </header>
          <nav className="fields" aria-label="Hauptnavigation">
            <ul>
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <main id="inhalt">{children}</main>
          <footer className="validation">
            <p className="validation__disclosure">
              Betrieben von Telju Fitness BeNeLux B.V., einem der verglichenen Hersteller.
            </p>
            <ul className="validation__links">
              <li>
                <a href="/impressum">Impressum</a>
              </li>
              <li>
                <a href="/datenschutz">Datenschutz</a>
              </li>
              <li>
                <a href="/autor/jay-whey">Autor: Jay Whey</a>
              </li>
            </ul>
          </footer>
        </div>
        <script defer src="/_vercel/insights/script.js" />
      </body>
    </html>
  );
}
