// app/privacy-policy/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { FiShield, FiLock, FiArrowLeft, FiCheck } from "react-icons/fi";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Privacy Policy | Raj Mehra (Raaz Mehra)",
  description:
    "Privacy policy and data transparency statement for the personal portfolio of Raj Mehra (Raaz Mehra).",
  alternates: {
    canonical: "https://theraazprofile.vercel.app/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#05070D] text-[#F8FAFC] pt-28 sm:pt-36 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#94A3B8] hover:text-[#38BDF8] transition mb-8"
        >
          <FiArrowLeft /> Back to Home
        </Link>

        {/* Title */}
        <div className="border-b border-white/5 pb-6 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-[#38BDF8] raaz-pill mb-3">
            <FiShield /> Privacy & Data Transparency
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F8FAFC] font-editorial mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Last Updated: November 2026 • Individual Developer Portfolio Statement
          </p>
        </div>

        {/* Statement Content */}
        <div className="raaz-card rounded-3xl p-6 sm:p-10 space-y-6 text-sm sm:text-base text-[#E2E8F0] leading-relaxed border border-white/10">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#F8FAFC] flex items-center gap-2">
              <FiLock className="text-[#38BDF8]" /> 1. Overview & Data Philosophy
            </h2>
            <p className="text-[#94A3B8]">
              This website (<code className="text-[#38BDF8]">https://theraazprofile.vercel.app</code>) is the personal professional portfolio of Raj Mehra (also known as Raaz Mehra), an individual Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India.
            </p>
            <p className="text-[#94A3B8]">
              No user accounts are required to view this website. No advertising trackers, cookies, or monetization surveillance scripts are installed on this site.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              2. Information Collected via Project Inquiry Form
            </h2>
            <p className="text-[#94A3B8]">
              When you submit a project brief through our contact form, you provide your name, email address, subject/service category, and project message. This information is utilized exclusively for direct communication regarding your inquiry and is never shared, rented, or sold.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              3. Direct Communication Channels
            </h2>
            <p className="text-[#94A3B8]">
              All project communications utilize documented protocols:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#94A3B8]">
              <li>
                <strong className="text-[#F8FAFC]">WhatsApp:</strong> Direct messaging through WhatsApp&apos;s encrypted platform (<code className="text-[#38BDF8]">wa.me/917509291446</code>).
              </li>
              <li>
                <strong className="text-[#F8FAFC]">Direct Email:</strong> Processed through standard secure email protocol (<code className="text-[#38BDF8]">nagiyaraj.725@gmail.com</code>).
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              4. External Code Repositories & Profiles
            </h2>
            <p className="text-[#94A3B8]">
              This portfolio links directly to external developer platforms including GitHub, LinkedIn, and Instagram. Each third-party platform operates under its own respective privacy policy.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              5. Contact Regarding Privacy
            </h2>
            <p className="text-[#94A3B8]">
              If you have any questions regarding data transparency, please contact Raj Mehra directly:
            </p>
            <p className="font-mono text-xs sm:text-sm text-[#38BDF8]">
              Email: {PERSONAL_INFO.email} • Location: Seoni, Madhya Pradesh, India (480661)
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
