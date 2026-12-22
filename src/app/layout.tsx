import type { Metadata } from "next";
import { headers } from "next/headers";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { IBM_Plex_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// IBM Plex Sans keeps dense catalogue information highly legible.
// Space Grotesk gives headings a more distinctive, technical character.
const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export function generateMetadata(): Metadata {
  const locale = headers().get("x-arngren-locale") === "en" ? "en" : "nb";
  return locale === "nb"
    ? { title: "Arngren | Oppdag noe annerledes", description: "Elektriske kjøretøy, dingser, roboter og kuriositeter, samlet på ett sted." }
    : { title: "Arngren | Discover something different", description: "Electric vehicles, gadgets, robots and curiosities, all in one place." };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = headers().get("x-arngren-locale") === "en" ? "en" : "nb";
  return (
    <html lang={locale} className={`${body.variable} ${display.variable}`}>
      <body>
        <LocaleProvider locale={locale}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          {locale === "nb" ? "Hopp til innhold" : "Skip to content"}
        </a>
        <Navbar />
        <div id="main">{children}</div>
        <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
