import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { OrderProvider } from "@/components/order";
import { CookieNotice } from "@/components/cookie-notice";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "VeloraClouds | Game server, VPS and cloud hosting", template: "%s | VeloraClouds" },
  description: "Game server, VPS, RDP, dedicated, web and Discord bot hosting across 7 countries. Orders and payments are handled through the VeloraClouds Discord.",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  openGraph: { siteName: "VeloraClouds", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f2efe7",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">Skip to content</a>
        <OrderProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CookieNotice />
        </OrderProvider>
        <Analytics />
      </body>
    </html>
  );
}
