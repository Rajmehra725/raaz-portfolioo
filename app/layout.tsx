// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import { PERSONAL_INFO } from "@/data/portfolioData";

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
  metadataBase: new URL("https://theraazprofile.vercel.app"),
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
  ],
  authors: [{ name: "Raaz Mehra", url: "https://theraazprofile.vercel.app" }],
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
      "Building digital experiences that feel different. Explore interactive 3D web applications, verified SaaS systems, and mobile architectures.",
    url: "https://theraazprofile.vercel.app",
    siteName: "Raaz Mehra Portfolio",
    locale: "en_US",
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
      "Building digital experiences that feel different. Next.js 16, Three.js, React Native, Framer Motion.",
    images: ["/profile.webp"],
    creator: "@raazmehra",
  },
  alternates: {
    canonical: "https://theraazprofile.vercel.app",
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

// JSON-LD Structured Data Schema
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://theraazprofile.vercel.app/#person",
      name: PERSONAL_INFO.name,
      alternateName: PERSONAL_INFO.legalName,
      jobTitle: PERSONAL_INFO.title,
      description: PERSONAL_INFO.bio,
      url: "https://theraazprofile.vercel.app",
      image: "https://theraazprofile.vercel.app/profile.webp",
      sameAs: [
        PERSONAL_INFO.githubUrl,
        PERSONAL_INFO.linkedinUrl,
        PERSONAL_INFO.instagramUrl,
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Seoni",
        addressRegion: "Madhya Pradesh",
        addressCountry: "India",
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
      "@id": "https://theraazprofile.vercel.app/#website",
      url: "https://theraazprofile.vercel.app",
      name: "Raaz Mehra Portfolio",
      publisher: {
        "@id": "https://theraazprofile.vercel.app/#person",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-[#05070D] text-[#F5F7FF]`}>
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
