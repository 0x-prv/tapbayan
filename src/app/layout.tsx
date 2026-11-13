
import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, DM_Sans } from "next/font/google";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { LanguageProvider } from "@/components/layout/language-provider";

import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: "600",
  display: "swap",
});

const themeBootstrap = `(() => {
  try {
    const stored = localStorage.getItem("tapbayan-theme");
    document.documentElement.dataset.theme = stored === "light" ? "light" : "dark";
  } catch {
    document.documentElement.dataset.theme = "dark";
  }
})();`;

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tapbayan | Smart NFC Solutions for Modern Businesses",
    template: "%s | Tapbayan",
  },
  description:
    "Turn every tap into meaningful customer connections. Tapbayan helps businesses boost engagement, collect reviews, and create seamless digital experiences with smart NFC solutions.",
  applicationName: "Tapbayan",
  keywords: [
    "Tapbayan",
    "NFC Philippines",
    "NFC business solutions",
    "NFC acrylic display",
    "NFC review stand",
    "smart NFC products",
    "customer engagement",
    "digital business solutions",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    siteName: "Tapbayan",
    title: "Tapbayan | One Tap. More Connections.",
    description:
      "Premium NFC solutions for businesses and professionals in the Philippines.",
    images: [
      {
        url: "/images/og/tapbayan-og.png",
        width: 1200,
        height: 630,
        alt: "Tapbayan NFC Smart Connect",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tapbayan | One Tap. More Connections.",
    description:
      "Premium NFC solutions for businesses and professionals in the Philippines.",
    images: ["/images/og/tapbayan-og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#071a15" },
    { media: "(prefers-color-scheme: light)", color: "#f7f5ee" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      data-theme="dark"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>

      <body
        className={`${dmSans.variable} ${barlowCondensed.variable} antialiased`}
      >
        <ThemeProvider>
          <LanguageProvider>
            <div className="flex min-h-screen flex-col">
              <Navbar />

              <main id="main-content" className="flex-1">
                {children}
              </main>

              <Footer />
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
