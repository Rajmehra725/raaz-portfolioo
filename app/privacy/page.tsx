// app/privacy/page.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiShield, FiLock, FiArrowLeft } from "react-icons/fi";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#05070D] text-[#F5F7FF] pt-28 sm:pt-36 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#929BB0] hover:text-[#39A9FF] transition"
          >
            <FiArrowLeft /> Back to Home
          </Link>

          {/* Title */}
          <div className="border-b border-white/5 pb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-[#39A9FF] raaz-pill mb-3">
              <FiShield /> Privacy & Data Transparency
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F7FF] font-editorial mb-2">
              Privacy Policy
            </h1>
            <p className="text-sm text-[#929BB0]">
              Last Updated: November 2026 • Frontend Transparency Statement
            </p>
          </div>

          {/* Statement Cards */}
          <div className="raaz-card rounded-3xl p-6 sm:p-10 space-y-6 text-sm sm:text-base text-[#D4DAE8] leading-relaxed border border-white/10">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#F5F7FF] flex items-center gap-2">
                <FiLock className="text-[#39A9FF]" /> 1. Data Processing Transparency
              </h2>
              <p className="text-[#929BB0]">
                This website is an independent creative portfolio and engineering showcase for Raaz Mehra. Any information submitted through the project inquiry form is strictly transmitted for direct correspondence and project scoping. No visitor data is sold, rented, or distributed to advertising networks.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#F5F7FF]">
                2. Direct Communications Channels
              </h2>
              <p className="text-[#929BB0]">
                All client inquiries and discussions are conducted through direct peer-to-peer protocols:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[#929BB0]">
                <li>
                  <strong className="text-[#F5F7FF]">WhatsApp Direct:</strong> Initiates an encrypted chat via WhatsApp’s official API (<code className="text-[#39A9FF]">wa.me</code>).
                </li>
                <li>
                  <strong className="text-[#F5F7FF]">Direct Email:</strong> Handled securely by your device’s native mail client (<code className="text-[#39A9FF]">mailto:{PERSONAL_INFO.email}</code>).
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#F5F7FF]">
                3. Browser Session State
              </h2>
              <p className="text-[#929BB0]">
                Client-side <code className="text-xs bg-[#05070D] border border-white/10 px-2 py-0.5 rounded text-[#39A9FF]">sessionStorage</code> is used solely for non-intrusive presentation logic:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[#929BB0]">
                <li>Suppressing repetitive preloader playback during active browsing navigation (<code className="text-[#39A9FF]">raaz_preloader_seen</code>).</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#F5F7FF]">
                4. Third-Party Links & Repositories
              </h2>
              <p className="text-[#929BB0]">
                This portfolio features links to verified external code repositories (GitHub), professional networks (LinkedIn, Instagram), and live project deployments. Raaz Mehra is not responsible for the privacy policies or content of external third-party sites.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#F5F7FF]">
                5. Contact & Inquiries
              </h2>
              <p className="text-[#929BB0]">
                For any inquiries regarding this website, security, or project collaborations, reach out directly:
              </p>
              <p className="font-mono text-xs sm:text-sm text-[#39A9FF]">
                Email: {PERSONAL_INFO.email} • WhatsApp: {PERSONAL_INFO.phone}
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
