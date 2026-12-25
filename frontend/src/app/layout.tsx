import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { MotionProvider, ScrollProgressBar } from "@/components/MotionPrimitives";
import { GrapeBotWidget } from "@/components/chatbot/GrapeBotWidget";
import { LiquidButtonEnhancer } from "@/components/LiquidButtonEnhancer";
import { SITE } from "@/lib/site";

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.defaultTitle,
    template: "%s | GrapeC",
  },
  description: SITE.defaultDescription,
  applicationName: SITE.name,
  keywords: [
    "GrapeC",
    "digital service company",
    "website development India",
    "Next.js web development",
    "e-commerce website services",
    "AI automation services",
    "n8n automation",
    "WhatsApp chatbot development",
    "3D design services India",
    "architectural visualization",
    "product 3D modeling",
    "college projects and reports",
    "IoT final year projects",
    "IEEE journal formatting",
    "digital marketing agency India",
    "video editing services Reels Shorts",
    "Meta Ads management",
    "social media post design and posting",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
    images: [
      {
        url: "/brand/grapec-logo.webp",
        width: 1080,
        height: 1200,
        alt: "GrapeC — Digital Service Company official logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
    images: ["/brand/grapec-logo.webp"],
  },
  alternates: {
    canonical: SITE.url,
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/brand/grapec-logo.webp`,
  description: SITE.defaultDescription,
  email: SITE.email,
  foundingDate: "2026",
  areaServed: "Worldwide",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: `+${SITE.whatsappNumber}`,
    contactType: "customer service",
    availableLanguage: ["English", "Tamil", "Hindi"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  description: SITE.defaultDescription,
  publisher: {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-gc-loading="1" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Montserrat:wght@600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-body antialiased">
        <noscript>
          <style>{`html[data-gc-loading="1"] body{overflow:auto}html[data-gc-loading="1"] body>*{visibility:visible!important}#gc-boot-cover{display:none!important}`}</style>
        </noscript>
        {/* Instant opaque SSR boot curtain so the site NEVER flashes before the preloader */}
        <div
          id="gc-boot-cover"
          aria-hidden="true"
          suppressHydrationWarning
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2147483646,
            background: "radial-gradient(circle at 50% 38%, #ffffff 28%, #f5f0fa 100%)",
          }}
        />
        {/* Official GrapeC preloader (version-busted) + emergency-only failsafe (4.5s) */}
        <Script src="/grapec-preloader.js?v=5" strategy="beforeInteractive" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "setTimeout(function(){if(!document.getElementById('gc')){document.documentElement.removeAttribute('data-gc-loading');var c=document.getElementById('gc-boot-cover');if(c){c.style.display='none';c.style.pointerEvents='none';c.style.opacity='0';}}},4500);",
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-md focus:bg-plum focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <MotionProvider>
          <ScrollProgressBar />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <LiquidButtonEnhancer />
          <GrapeBotWidget />
        </MotionProvider>

        {/* Google Tag Manager & Google Analytics 4 */}
        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PW8JVGKV"
          strategy="afterInteractive"
        />
        <Script
          id="ga4-script"
          src="https://www.googletagmanager.com/gtag/js?id=G-BQ95C2WT51"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            gtag('js', new Date());
            gtag('config', 'G-BQ95C2WT51');
          `}
        </Script>
      </body>
    </html>
  );
}
