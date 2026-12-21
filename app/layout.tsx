import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { TopBar } from "@/components/TopBar";
import { Footer } from "@/components/Footer";
import { ConciergeWidget } from "@/components/ConciergeWidget";
import { RevealObserver } from "@/components/RevealObserver";
import { ScrollProgress } from "@/components/ScrollProgress";
import { MobileBar } from "@/components/MobileBar";
import { CartProvider } from "@/lib/cart-context";
import { organizationJsonLd, websiteJsonLd, SITE_URL } from "@/lib/schema";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const SITE_NAME = "CIRRUS";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CIRRUS | Portable Oxygen Concentrators & CPAP/BiPAP Systems",
    template: "%s | CIRRUS",
  },
  description:
    "Portable oxygen concentrators from 2.8 lbs, plus CPAP and BiPAP systems. One clear self-pay price. Ships within 24 hours of verification, delivered the next business day.",
  alternates: { canonical: SITE_URL },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: SITE_URL,
    title: "CIRRUS | Portable Oxygen Concentrators & CPAP/BiPAP Systems",
    description:
      "Portable oxygen from 2.8 lbs. CPAP and BiPAP systems. One clear price. Ships within 24 hours of verification, delivered the next business day.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CIRRUS | Portable Oxygen Concentrators & CPAP/BiPAP Systems",
    description:
      "Portable oxygen from 2.8 lbs. CPAP and BiPAP systems. One clear price. Ships within 24 hours of verification, delivered the next business day.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // The anti-FOUC script below sets data-theme before hydration, which
      // will legitimately differ from the server-rendered markup — this is
      // the standard, expected way to suppress that specific warning.
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        {/* Runs before paint so a stored theme choice applies with no flash —
            without this the toggle would still work but flicker on load. The
            `reveal-ready` flag gates the scroll-reveal hidden state: it's added
            here (JS present) so content only starts hidden when JS can reveal
            it — no-JS visitors see everything immediately. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('cirrus-theme');if(t)document.documentElement.setAttribute('data-theme',t);document.documentElement.classList.add('reveal-ready');}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:font-semibold focus:text-[var(--accent-ink)]"
        >
          Skip to main content
        </a>
        <CartProvider>
          <ScrollProgress />
          <TopBar />
          <Nav />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <ConciergeWidget />
          <MobileBar />
          <RevealObserver />
        </CartProvider>
      </body>
    </html>
  );
}
