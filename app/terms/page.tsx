// app/terms/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { FiFileText, FiArrowLeft } from "react-icons/fi";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Terms and Conditions | Raj Mehra (Raaz Mehra)",
  description:
    "Terms of service and project engagement guidelines for the software development portfolio of Raj Mehra (Raaz Mehra).",
  alternates: {
    canonical: "https://theraazprofile.vercel.app/terms",
  },
};

export default function TermsPage() {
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
            <FiFileText /> Legal Terms of Engagement
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F8FAFC] font-editorial mb-2">
            Terms and Conditions
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Last Updated: November 2026 • Individual Professional Practitioner
          </p>
        </div>

        {/* Content */}
        <div className="raaz-card rounded-3xl p-6 sm:p-10 space-y-6 text-sm sm:text-base text-[#E2E8F0] leading-relaxed border border-white/10">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              1. Professional Capacity & Identity
            </h2>
            <p className="text-[#94A3B8]">
              Raj Mehra (professionally known as Raaz Mehra) operates as an independent software engineer, full-stack developer, and app developer based in Seoni, Madhya Pradesh, India. All services and project contracts are conducted on an individual practitioner basis.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              2. Intellectual Property & Code Ownership
            </h2>
            <p className="text-[#94A3B8]">
              Upon complete fulfillment of agreed contractual milestones and payments for client engagements, full ownership of custom-developed application source code is transferred to the client, subject to the terms of the individual project agreement. Open-source repositories and public portfolio demonstrations remain licensed under their respective repository licenses (MIT, Apache, etc.).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              3. Project Scoping & Milestone Delivery
            </h2>
            <p className="text-[#94A3B8]">
              Development work proceeds following mutual agreement on project scope, technology selections, deliverables, and timeline milestones. Any material modifications to project scope after project commencement may be subject to timeline and budget adjustments.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              4. External Services & Third-Party Platforms
            </h2>
            <p className="text-[#94A3B8]">
              Hosting infrastructure (Vercel, Render, AWS), third-party APIs (Stripe, maps, SMS gateways), and domain registrations are governed by their respective service provider terms. Raj Mehra assists in configuration and deployment but is not liable for third-party upstream outages or service policy changes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              5. Contact & Inquiries
            </h2>
            <p className="text-[#94A3B8]">
              For contract terms, engagement proposals, or legal questions, contact Raj Mehra directly:
            </p>
            <p className="font-mono text-xs sm:text-sm text-[#38BDF8]">
              Email: {PERSONAL_INFO.email} • WhatsApp: {PERSONAL_INFO.phone}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
