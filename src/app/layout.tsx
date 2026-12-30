import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site-config";
import { UNIVERSITY_AFFILIATIONS } from "@/data/university-affiliations";
import { INTRO_CONFIG } from "@/config/intro.config";
import { SignatureIntro } from "@/components/intro/SignatureIntro";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const CANONICAL_ORIGIN = SITE_CONFIG.url.replace(/\/$/, "");
const IS_PREVIEW_DEPLOYMENT = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_ORIGIN),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.links.linkedin }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: `${CANONICAL_ORIGIN}/`,
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: `${CANONICAL_ORIGIN}/`,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.ogTitle,
    description: SITE_CONFIG.ogDescription,
    images: [
      {
        url: "/images/og-prakash-nimbalkar.png",
        width: 1200,
        height: 630,
        alt: "Prakash Nimbalkar — Business Coach & Startup Mentor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.ogTitle,
    description: SITE_CONFIG.ogDescription,
    images: ["/images/og-prakash-nimbalkar.png"],
  },
  robots: IS_PREVIEW_DEPLOYMENT
    ? {
        index: false,
        follow: false,
        nocache: true,
        googleBot: {
          index: false,
          follow: false,
        },
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredDataGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${CANONICAL_ORIGIN}/#person`,
        name: SITE_CONFIG.name,
        jobTitle: "Business Coach, Startup Mentor & Strategic Advisor",
        description: SITE_CONFIG.description,
        url: `${CANONICAL_ORIGIN}/`,
        mainEntityOfPage: {
          "@id": `${CANONICAL_ORIGIN}/#profilepage`,
        },
        email: `mailto:${SITE_CONFIG.email}`,
        image: {
          "@type": "ImageObject",
          url: `${CANONICAL_ORIGIN}/images/hero/prakash-hero-executive.webp`,
          width: 768,
          height: 960,
          caption:
            "Prakash Nimbalkar — Business Coach, Startup Mentor, Strategic Advisor & Certified Independent Director",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        workLocation: {
          "@type": "Place",
          name: SITE_CONFIG.location,
        },
        sameAs: [
          SITE_CONFIG.links.linkedin,
          SITE_CONFIG.links.topmate,
          SITE_CONFIG.links.youtube,
          SITE_CONFIG.links.instagram,
        ],
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: "Certified Independent Director",
          credentialCategory: "Independent Directors Databank Member",
          recognizedBy: {
            "@type": "Organization",
            name: "Indian Institute of Corporate Affairs",
          },
        },
        knowsAbout: [...SITE_CONFIG.seoKeywords],
        affiliation: [
          { "@type": "Organization", name: "PW Institute of Innovation" },
          { "@type": "Organization", name: "Wadhwani Foundation" },
          { "@type": "Organization", name: "NASSCOM" },
          { "@type": "Organization", name: "MeitY" },
          { "@type": "Organization", name: "C-CAMP" },
          { "@type": "Organization", name: "UnLtd India" },
          { "@type": "Organization", name: "AIC-IIIT Kottayam" },
          { "@type": "Organization", name: "TiE Bangalore" },
          { "@type": "Organization", name: "iTNT Hub" },
          { "@type": "Organization", name: "Steinbeis" },
          ...UNIVERSITY_AFFILIATIONS.map((inst) => ({
            "@type": "EducationalOrganization",
            name: inst.name,
          })),
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${CANONICAL_ORIGIN}/#website`,
        url: `${CANONICAL_ORIGIN}/`,
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.description,
        inLanguage: "en-IN",
        publisher: {
          "@id": `${CANONICAL_ORIGIN}/#person`,
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#050505] text-[#F5F1E8] antialiased selection:bg-[#8B5CF6]/30 selection:text-[#F5F1E8]">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(!${JSON.stringify(INTRO_CONFIG.enabled)})return;if(window.location.pathname!=="/")return;if(window.matchMedia("(prefers-reduced-motion:reduce)").matches)return;if(!${JSON.stringify(INTRO_CONFIG.replayOnRefresh)}&&window.sessionStorage.getItem(${JSON.stringify(INTRO_CONFIG.sessionKey)})==="1")return;document.documentElement.dataset.pnIntro="active";}catch(e){}})();`,
          }}
        />
        <SignatureIntro />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-[#F5F1E8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#111111]"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />

        {SITE_CONFIG.features.enableAnalytics &&
          SITE_CONFIG.features.gaMeasurementId && (
            <>
              <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.features.gaMeasurementId}`}
                strategy="afterInteractive"
              />
              <Script id="ga4-init" strategy="afterInteractive">
                {`
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${SITE_CONFIG.features.gaMeasurementId}');
                `}
              </Script>
            </>
          )}

        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
