
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/context/ThemeContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import { PERSONAL_INFO } from "@/data/portfolioData";

const SITE_URL = "https://theraazprofile.vercel.app";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#05070D",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // Google Search Console Verification
  verification: {
    google: "z5iySbQNL0u4rDXmtVWQDMgtwJW1oyXWUNBLv3MUkvA",
  },

  title: {
    default: "Raj Mehra (Raaz Mehra) — Full Stack Developer & App Developer",
    template: "%s | Raj Mehra (Raaz Mehra)",
  },

  description:
    "Official portfolio of Raj Mehra (Raaz Mehra) — Full Stack Developer & App Developer based in Seoni, Madhya Pradesh, India. Engineering modern websites, React Native mobile apps, Next.js platforms, and immersive digital experiences.",

  keywords: [
    "Raj Mehra",
    "Raaz Mehra",
    "Raj Mehra (Raaz Mehra)",
    "Full Stack Developer",
    "App Developer",
    "Web Developer",
    "Software Developer in Seoni",
    "Software Engineer in Seoni",
    "Best Software Engineer in Seoni",
    "Website Development Seoni",
    "App Developer in Seoni",
    "React Native Developer",
    "Next.js Developer",
    "Software Developer Madhya Pradesh",
    "Creative Developer",
    "Three.js Developer",
    "Digital Experience Creator",
  ],

  authors: [
    {
      name: "Raj Mehra (Raaz Mehra)",
      url: SITE_URL,
    },
  ],

  creator: "Raj Mehra (Raaz Mehra)",
  publisher: "Raj Mehra (Raaz Mehra)",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  openGraph: {
    title: "Raj Mehra (Raaz Mehra) — Full Stack Developer & App Developer",
    description:
      "Building modern websites, cross-platform mobile apps, and high-performance digital experiences. Based in Seoni, Madhya Pradesh, India.",
    url: SITE_URL,
    siteName: "Raj Mehra (Raaz Mehra) Portfolio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/profile.webp",
        width: 800,
        height: 800,
        alt: "Raj Mehra (Raaz Mehra) — Full Stack Developer & App Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Raj Mehra (Raaz Mehra) — Full Stack Developer & App Developer",
    description:
      "Building modern websites, mobile applications & digital experiences. Next.js, React Native, Three.js.",
    images: ["/profile.webp"],
    creator: "@raazmehra",
  },

  alternates: {
    canonical: SITE_URL,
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

  icons: {
    icon: "/favicon.ico",
  },
};

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Raj Mehra",
      alternateName: ["Raaz Mehra", "Raj Mehra (Raaz Mehra)"],
      jobTitle: "Full Stack Developer & App Developer",
      description:
        "Raj Mehra (professionally known as Raaz Mehra) is a Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India. Specializing in high-performance web applications, React Native mobile apps, Next.js architecture, and immersive digital experiences.",
      url: SITE_URL,
      image: `${SITE_URL}/profile.webp`,

      sameAs: [
        PERSONAL_INFO.githubUrl,
        PERSONAL_INFO.linkedinUrl,
        PERSONAL_INFO.instagramUrl,
      ].filter(Boolean),

      address: {
        "@type": "PostalAddress",
        addressLocality: "Seoni",
        addressRegion: "Madhya Pradesh",
        postalCode: "480661",
        addressCountry: "IN",
      },

      homeLocation: {
        "@type": "Place",
        name: "Seoni, Madhya Pradesh, India",
      },

      knowsAbout: [
        "Full Stack Development",
        "Mobile Application Development",
        "React Native",
        "Next.js",
        "React",
        "TypeScript",
        "Creative Web Development",
        "Three.js & WebGL",
        "SaaS Architecture",
        "UI/UX Design",
        "Website Development",
        "REST APIs & Cloud Services",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Raj Mehra (Raaz Mehra) Portfolio",
      description:
        "Official professional portfolio and technical platform of Raj Mehra (Raaz Mehra).",
      publisher: {
        "@id": `${SITE_URL}/#person`,
      },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Escape HTML-sensitive characters in JSON-LD.
  const safeJsonLd = JSON.stringify(jsonLd).replace(
    /</g,
    "\\u003c"
  );

  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd,
          }}
        />
      </head>

      <body
        className={`${inter.variable} font-sans antialiased bg-[#05070D] text-[#F5F7FF]`}
      >
        <ThemeProvider>
          {/* Initial Branded Preloader */}
          <LoadingScreen />

          {/* Floating Minimal Navigation */}
          <Header />

          {/* Page Body Container */}
          <div className="min-h-screen">
            {children}
          </div>

          {/* Footer */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
