import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site-config";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [...SITE_CONFIG.seoKeywords],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.links.linkedin }],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/og-prakash-nimbalkar.png",
        width: 1200,
        height: 630,
        alt: "Prakash Nimbalkar — Business Coach, Startup Mentor & Strategic Advisor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: ["/images/og-prakash-nimbalkar.png"],
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    jobTitle: "Business Coach, Startup Mentor & Strategic Advisor",
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    email: `mailto:${SITE_CONFIG.email}`,
    image: `${SITE_CONFIG.url}/images/og-prakash-nimbalkar.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    sameAs: [
      SITE_CONFIG.links.linkedin,
      SITE_CONFIG.links.youtube,
      SITE_CONFIG.links.instagram,
      SITE_CONFIG.links.topmate,
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "Certified Independent Director",
      credentialCategory: "Independent Directors Databank Member",
      recognizedBy: {
        "@type": "Organization",
        name: "Indian Institute of Corporate Affairs",
        sameAs: "https://www.linkedin.com/school/13348212/",
      },
    },
    knowsAbout: [
      "Business Coaching",
      "Startup Mentoring",
      "Go-To-Market Strategy",
      "Customer Acquisition Strategy",
      "Startup Revenue Strategy",
      "Founder Advisory",
      "Marketing and Branding",
      "SME Business Growth",
    ],
    affiliation: [
      { "@type": "Organization", name: "PW Institute of Innovation" },
      { "@type": "Organization", name: "Wadhwani Foundation" },
      { "@type": "Organization", name: "NASSCOM" },
      { "@type": "Organization", name: "MeitY" },
      { "@type": "Organization", name: "C-CAMP" },
      { "@type": "Organization", name: "UnLtd India" },
      { "@type": "Organization", name: "AIC-IIIT Kottayam" },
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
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
