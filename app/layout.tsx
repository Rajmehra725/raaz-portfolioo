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
    default: "Raj Mehra (Raaz Mehra) — Full Stack Developer & App Developer",
    template: "%s | Raj Mehra (Raaz Mehra)",
  },

  description:
    "Official portfolio of Raj Mehra (Raaz Mehra) — Full Stack Developer & App Developer based in Seoni, Madhya Pradesh, India. Engineering modern websites, React Native mobile apps, Next.js platforms, and scalable digital solutions.",

  keywords: [
    "Raj Mehra",
    "Raaz Mehra",
    "Raj Mehra (Raaz Mehra)",
    "Full Stack Developer",
    "App Developer",
    "Web Developer",
    "Software Developer in Seoni",
    "Software Engineer in Seoni",
    "Best Software Developer in Seoni",
    "Website Developer in Seoni",
    "Mobile App Developer in Seoni",
    "React Native Developer",
    "Next.js Developer",
    "Software Developer Madhya Pradesh",
    "Full Stack Developer in Seoni",
    "Raj Mehra Seoni",
    "Raaz Mehra Seoni",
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
      "Building modern websites, powerful web applications, and mobile experiences. Based in Seoni, Madhya Pradesh, India.",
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
      "Building modern websites, powerful web applications, and mobile experiences. Next.js, React Native, TypeScript, Node.js.",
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

// JSON-LD Structured Data for Root Layout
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
        "Raj Mehra (professionally known as Raaz Mehra) is a Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India. Specializing in high-performance web applications, React Native mobile apps, Next.js architecture, and digital solutions.",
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
        "Node.js & Express",
        "MongoDB & PostgreSQL",
        "UI/UX Development",
        "Website Optimization",
        "REST APIs & Webhooks",
        "Three.js & WebGL",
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
