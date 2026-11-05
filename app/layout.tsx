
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
    default: "Raaz Mehra — Creative Developer & Full Stack Architect",
    template: "%s | Raaz Mehra",
  },

  description:
    "Official portfolio of Raaz Mehra: Creative Developer, Full Stack Developer, and Digital Experience Creator. Engineering immersive 3D digital experiences with Next.js 16, Three.js, React Native, and Framer Motion.",

  keywords: [
    "Raaz Mehra",
    "Creative Developer",
    "Full Stack Developer",
    "Digital Experience Creator",
    "Three.js Developer",
    "Next.js Architect",
    "React Native Engineer",
    "WebGL 3D Portfolio",
    "Raj Mehra",
    "Software Engineer India",
    "Web Developer",
    "Software Developer in Seoni",
    "Website Developer in Seoni",
  ],

  authors: [
    {
      name: "Raaz Mehra",
      url: SITE_URL,
    },
  ],

  creator: "Raaz Mehra",
  publisher: "Raaz Mehra",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  openGraph: {
    title: "Raaz Mehra — Creative Developer & Digital Experience Creator",
    description:
      "Building digital experiences that feel different. Explore interactive 3D web applications, SaaS systems, and mobile architectures.",
    url: SITE_URL,
    siteName: "Raaz Mehra Portfolio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/profile.webp",
        width: 800,
        height: 800,
        alt: "Raaz Mehra — Creative Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Raaz Mehra — Creative Developer & Full Stack Architect",
    description:
      "Building digital experiences that feel different. Next.js, Three.js, React Native, Framer Motion.",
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
      name: PERSONAL_INFO.name,
      alternateName: PERSONAL_INFO.legalName,
      jobTitle: PERSONAL_INFO.title,
      description: PERSONAL_INFO.bio,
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
        addressCountry: "IN",
      },

      knowsAbout: [
        "Creative Web Development",
        "Three.js & WebGL",
        "React",
        "Next.js",
        "React Native",
        "Full Stack Development",
        "SaaS Architecture",
        "UI/UX Design",
        "Mobile App Development",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Raaz Mehra Portfolio",
      description:
        "Official professional portfolio of Raaz Mehra.",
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
