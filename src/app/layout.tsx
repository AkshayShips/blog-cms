import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Suspense } from "react";
import { Tracking } from "@/components/Tracking";
import { ADS_PROVIDER, ADSENSE_CLIENT, GROW_SITE_ID, JOURNEY_SCRIPT_URL, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

// Bricolage Grotesque: characterful display face for headings. Geist: clean UI and body text.
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  // Base for relative URLs in canonical and OpenGraph tags. Set
  // NEXT_PUBLIC_SITE_URL to your real domain once you have one.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: { default: `${SITE_NAME}: ${SITE_TAGLINE}`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${geist.variable} h-full antialiased`}>
      <head>
        {/* Grow is defined here and started by <Tracking> once the visitor's consent rules allow it. */}
        {GROW_SITE_ID && (
          <script
            data-grow-initializer=""
            dangerouslySetInnerHTML={{
              __html: `window.ppStartGrow=function(){window.growMe||((window.growMe=function(e){window.growMe._.push(e);}),(window.growMe._=[]));var e=document.createElement("script");(e.type="text/javascript"),(e.src="https://faves.grow.me/main.js"),(e.defer=!0),e.setAttribute("data-grow-faves-site-id","${GROW_SITE_ID}");var t=document.getElementsByTagName("script")[0];t.parentNode.insertBefore(e,t);};`,
            }}
          />
        )}
        {JOURNEY_SCRIPT_URL && <script async data-noptimize="1" data-cfasync="false" src={JOURNEY_SCRIPT_URL} />}
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <SiteHeader />
        <div id="main" className="flex-1">
          {children}
        </div>
        <SiteFooter />
        <Suspense fallback={null}>
          <Tracking />
        </Suspense>
        {ADS_PROVIDER === "Google AdSense" && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
