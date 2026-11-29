import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { site } from "@/content/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Web, Software & Digital Growth in Banepa, Nepal`,
    template: `%s | ${site.name}`,
  },
  description:
    "Websites, custom software, mobile apps and SEO for businesses in Nepal, from Banepa, Kavre.",
  applicationName: site.name,
  authors: [{ name: site.founder }],
  openGraph: { type: "website", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // TODO(Prabin): add the Google Search Console verification code once the domain is live:
  // verification: { google: "..." },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="flex min-h-dvh flex-col bg-page font-sans text-neutral-700 antialiased">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-btn px-5 py-3 font-semibold text-on-btn focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Suspense fallback={null}>
          <RevealObserver />
        </Suspense>
      </body>
    </html>
  );
}
