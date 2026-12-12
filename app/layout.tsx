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

  // Preserved Google Search Console Verification
  verification: {
    google: "z5iySbQNL0u4rDXmtVWQDMgtwJW1oyXWUNBLv3MUkvA",
  },

  title: {
    default: "Raj Mehra (Raaz Mehra) | Full Stack & App Developer in Seoni",
    template: "%s | Raj Mehra (Raaz Mehra)",
  },

  description:
    "Discover Raj Mehra (Raaz Mehra), a Full Stack Developer and App Developer from Seoni, Madhya Pradesh, focused on modern web applications, mobile development and AI/ML.",

  keywords: [
    "Raj Mehra",
    "Raaz Mehra",
    "Raj Mehra (Raaz Mehra)",
    "Raj Mehra Seoni",
    "Raaz Mehra Seoni",
    "Full Stack Developer in Seoni",
    "App Developer in Seoni",
    "Web Developer in Seoni",
    "Software Developer in Seoni",
    "Full Stack Developer",
    "App Developer",
    "React Native Developer",
    "Next.js Developer",
    "M.Tech CSE AI ML AKS University Satna",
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
    title: "Raj Mehra (Raaz Mehra) | Full Stack & App Developer in Seoni",
    description:
      "Discover Raj Mehra (Raaz Mehra), a Full Stack Developer and App Developer from Seoni, Madhya Pradesh, focused on modern web applications, mobile development and AI/ML.",
    url: SITE_URL,
    siteName: "Raj Mehra (Raaz Mehra) Portfolio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/raj-mehra-profile-landscape.webp",
        width: 1200,
        height: 630,
        alt: "Raj Mehra (Raaz Mehra) — Full Stack Developer & App Developer in Seoni",
      },
      {
        url: "/images/raj-mehra-profile-square.webp",
        width: 800,
        height: 800,
        alt: "Raj Mehra (Raaz Mehra) Official Portrait",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Raj Mehra (Raaz Mehra) | Full Stack & App Developer in Seoni",
    description:
      "Full Stack Developer & App Developer from Seoni, Madhya Pradesh, building modern websites, mobile apps, and studying AI/ML.",
    images: ["/images/raj-mehra-profile-landscape.webp"],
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

// JSON-LD Structured Data for Root Layout
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Raj Mehra",
      alternateName: "Raaz Mehra",
      jobTitle: "Full Stack Developer & App Developer",
      description:
        "Raj Mehra, professionally known as Raaz Mehra, is an independent Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India. He focuses on building modern web applications, full-stack software solutions and mobile applications, with an academic specialization in Artificial Intelligence and Machine Learning.",
      url: SITE_URL,
      image: [
        `${SITE_URL}/images/raj-mehra-profile-square.webp`,
        `${SITE_URL}/images/raj-mehra-profile-portrait.webp`,
        `${SITE_URL}/images/raj-mehra-profile-landscape.webp`,
      ],

      sameAs: [
        PERSONAL_INFO.instagramUrl,
        PERSONAL_INFO.githubUrl,
        PERSONAL_INFO.linkedinUrl,
      ].filter(Boolean),

      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "AKS University",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Satna",
          addressRegion: "Madhya Pradesh",
          addressCountry: "IN",
        },
      },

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
        "Web Application Development",
        "Mobile Application Development",
        "Frontend Development",
        "Backend Development",
        "API Development & Integration",
        "Database Management",
        "React Native",
        "Next.js",
        "TypeScript",
        "Node.js & Express",
        "MongoDB & PostgreSQL",
        "Artificial Intelligence",
        "Machine Learning",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Raj Mehra (Raaz Mehra) Portfolio",
      description:
        "Official professional portfolio and digital identity of Raj Mehra (Raaz Mehra).",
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
  const safeJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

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
        className={`${inter.variable} font-sans antialiased bg-[#05070D] text-[#F8FAFC]`}
      >
        <ThemeProvider>
          {/* Initial Preloader */}
          <LoadingScreen />

          {/* Sticky Header Navigation */}
          <Header />

          {/* Page Body Container */}
          <div className="min-h-screen">
            {children}
          </div>

          {/* Premium Footer */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
