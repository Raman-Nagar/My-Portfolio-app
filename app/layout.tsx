import Header from "@/components/header";
import "./globals.css";
import { Inter, Fraunces } from "next/font/google";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import MotionProvider from "@/components/motion-provider";
import { Toaster } from "react-hot-toast";
import type { Metadata } from "next";
import { SITE } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Raman Nagar — Frontend Engineer & Independent Web Developer",
    template: "%s | Raman Nagar",
  },
  description:
    "Independent web developer and Frontend Engineer with 4+ years of experience specializing in React, Next.js, TypeScript, enterprise SaaS interfaces, and premium business websites.",
  keywords: [
    "Raman Nagar",
    "Frontend Engineer",
    "Independent Web Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Freelance Web Developer",
    "SaaS Dashboard Engineer",
    "Business Website Development",
    "TanStack Query",
    "Redux Toolkit",
    "React Flow",
    "next-intl",
    "Indore Developer",
  ],
  authors: [{ name: "Raman Nagar", url: SITE.url }],
  creator: "Raman Nagar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: "Raman Nagar",
    title: "Raman Nagar — Frontend Engineer & Independent Web Developer",
    description:
      "Building digital experiences that move businesses forward. React, Next.js, TypeScript, enterprise SaaS interfaces, and premium business websites.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Raman Nagar — Frontend Engineer & Independent Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Raman Nagar — Frontend Engineer & Independent Web Developer",
    description:
      "React, Next.js, TypeScript, enterprise SaaS interfaces, and premium business websites.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE.url,
  },
  verification: {
    google: "fPe56k8TwdW3VAlmSdoEsc8DZuoMQrN6bKYge_9LdJo",
  },
  manifest: "/manifest.webmanifest",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: "Frontend Engineer & Independent Web Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Indore",
    addressCountry: "IN",
  },
  sameAs: [SITE.github, SITE.linkedin],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "SaaS Dashboards",
    "Web Application Development",
    "Business Websites",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#b4532a" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme');
                  var isDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (isDark) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${fraunces.variable} font-sans bg-paper text-ink antialiased overflow-x-hidden`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[1000] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <MotionProvider>
              <Header />
              {children}
              <Footer />
              <ThemeSwitch />
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    background: "var(--surface-elevated)",
                    color: "var(--ink)",
                    border: "1px solid var(--line)",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </MotionProvider>
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
