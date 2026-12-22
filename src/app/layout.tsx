import type { Metadata } from "next";
import { headers } from "next/headers";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";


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
    <html lang={locale} >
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
