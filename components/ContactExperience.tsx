// components/ContactExperience.tsx
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolioData";
import {
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiCopy,
  FiCheck,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { FaWhatsapp, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function ContactExperience() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Website Development",
    message: "",
    _hp: "", // Honeypot field for bot protection
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Spam honeypot check
    if (formData._hp) {
      setStatus("error");
      setErrorMessage("Spam submission detected.");
      return;
    }

    // Client-side validations
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setStatus("error");
      setErrorMessage("Please enter a valid name (at least 2 characters).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!formData.subject.trim()) {
      setStatus("error");
      setErrorMessage("Please specify the subject or service.");
      return;
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setStatus("error");
      setErrorMessage("Please describe your project or inquiry (at least 10 characters).");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Submission could not be completed. Please reach out via WhatsApp.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network connection error. Please use WhatsApp or email directly.");
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden bg-[#05070D]">
      {/* Ambient background light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#2563EB]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Eyebrow & Headline */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.2em] text-[#38BDF8] raaz-pill border border-[#2563EB]/30 mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
            <span>START A CONVERSATION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F8FAFC] font-editorial mb-5"
          >
            HAVE AN IDEA? LET&apos;S BUILD SOMETHING{" "}
            <span className="text-gradient-electric">EXTRAORDINARY.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl mx-auto"
          >
            Whether you need a flagship website, a cross-platform mobile application, full-stack software, or local development in Seoni — I am ready to collaborate.
          </motion.p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Channels & Hub */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Direct WhatsApp Callout */}
            <div className="p-8 rounded-3xl raaz-card border border-[#2563EB]/30 bg-gradient-to-br from-[#0A1020] to-[#05070D]">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Fastest Response
                </span>
                <span className="text-xs font-mono text-[#94A3B8]">DIRECT WHATSAPP</span>
              </div>

              <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2">WhatsApp Direct Connect</h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] mb-6 leading-relaxed">
                Connect directly with Raj Mehra for instant project scoping, feature discussions, and technical consultations.
              </p>

              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-[0_10px_30px_rgba(16,185,129,0.35)] transition-all active:scale-98"
              >
                <FaWhatsapp size={20} />
                <span>Message on WhatsApp ({PERSONAL_INFO.phone})</span>
              </a>
            </div>

            {/* Email & Location Card */}
            <div className="p-8 rounded-3xl raaz-card space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] block mb-1">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-base sm:text-lg font-bold text-[#F8FAFC] hover:text-[#38BDF8] transition"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
                <button
                  onClick={copyEmail}
                  className="p-2.5 rounded-xl raaz-pill text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#38BDF8] transition cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copied ? <FiCheck className="text-emerald-400" size={16} /> : <FiCopy size={16} />}
                </button>
              </div>

              <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4 text-xs font-mono">
                <div>
                  <span className="text-[#64748B] uppercase block mb-0.5 flex items-center gap-1">
                    <FiMapPin size={12} className="text-[#38BDF8]" /> Location
                  </span>
                  <span className="text-[#94A3B8] font-semibold">{PERSONAL_INFO.location}</span>
                </div>
                <div>
                  <span className="text-[#64748B] uppercase block mb-0.5 flex items-center gap-1">
                    <FiPhone size={12} className="text-[#38BDF8]" /> Phone
                  </span>
                  <span className="text-[#94A3B8] font-semibold">{PERSONAL_INFO.phone}</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="p-6 rounded-3xl raaz-card flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                Verified Profiles
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl raaz-pill text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#38BDF8] transition"
                  aria-label="GitHub Profile"
                >
                  <FaGithub size={18} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl raaz-pill text-[#94A3B8] hover:text-[#38BDF8] hover:border-[#38BDF8] transition"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedin size={18} />
                </a>
                <a
                  href={PERSONAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl raaz-pill text-[#94A3B8] hover:text-[#38BDF8] hover:border-[#38BDF8] transition"
                  aria-label="Instagram Profile"
                >
                  <FaInstagram size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Functional Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl raaz-card border border-white/10 relative">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-12 text-center space-y-5"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                      <FiCheckCircle size={32} />
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC]">
                      Inquiry Transmitted Successfully
                    </h3>

                    <p className="text-sm text-[#94A3B8] max-w-md mx-auto leading-relaxed">
                      Thank you for reaching out. Your project requirements have been received, and Raj Mehra will review and reply to your email address shortly.
                    </p>

                    <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={PERSONAL_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 transition"
                      >
                        <FaWhatsapp size={16} />
                        <span>Continue in WhatsApp</span>
                      </a>

                      <button
                        onClick={() => {
                          setStatus("idle");
                          setFormData({
                            name: "",
                            email: "",
                            subject: "Website Development",
                            message: "",
                            _hp: "",
                          });
                        }}
                        className="px-6 py-3 rounded-xl btn-ghost-raaz text-xs font-semibold cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-1">
                      <h3 className="text-2xl font-bold text-[#F8FAFC] tracking-tight">
                        Send Project Brief
                      </h3>
                      <p className="text-xs text-[#94A3B8]">
                        Fill out the details below for direct project review and proposal scoping.
                      </p>
                    </div>

                    {/* Anti-Spam Honeypot (Hidden from humans, detected for bots) */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="_hp">Do not fill this field</label>
                      <input
                        id="_hp"
                        name="_hp"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData._hp}
                        onChange={(e) => setFormData({ ...formData, _hp: e.target.value })}
                      />
                    </div>

                    {/* Error Banner */}
                    {status === "error" && errorMessage && (
                      <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2.5">
                        <FiAlertCircle size={16} className="shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Name & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="name"
                          className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] font-semibold"
                        >
                          Your Name <span className="text-[#38BDF8]">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. John Doe"
                          className="w-full px-4 py-3 rounded-xl bg-[#05070D] border border-white/10 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#38BDF8] transition"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="email"
                          className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] font-semibold"
                        >
                          Email Address <span className="text-[#38BDF8]">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#05070D] border border-white/10 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#38BDF8] transition"
                        />
                      </div>
                    </div>

                    {/* Subject / Service Selection */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="subject"
                        className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] font-semibold"
                      >
                        Project Subject / Service Scope <span className="text-[#38BDF8]">*</span>
                      </label>
                      <select
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#05070D] border border-white/10 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8] transition cursor-pointer"
                      >
                        <option value="Website Development">Website Development (Next.js & React)</option>
                        <option value="Full Stack Development">Full Stack Development (Web & API)</option>
                        <option value="Mobile App Development">Mobile App Development (React Native & Android)</option>
                        <option value="UI/UX Development">UI/UX Development</option>
                        <option value="Backend Development">Backend Development & Microservices</option>
                        <option value="API Integration">API Integration</option>
                        <option value="Website Optimization">Website Optimization & Speed Boost</option>
                        <option value="SEO and Digital Solutions">SEO and Digital Solutions</option>
                        <option value="Software Development Seoni">Software Development in Seoni, MP</option>
                        <option value="General Engineering Consultation">General Engineering Inquiry</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="message"
                        className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] font-semibold"
                      >
                        Project Details & Requirements <span className="text-[#38BDF8]">*</span>
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell me about your project goals, required platforms, timeline, and feature expectations..."
                        className="w-full px-4 py-3 rounded-xl bg-[#05070D] border border-white/10 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#38BDF8] transition resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full py-4 rounded-xl btn-electric text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {status === "loading" ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>TRANSMITTING INQUIRY...</span>
                        </>
                      ) : (
                        <>
                          <span>TRANSMIT PROJECT BRIEF</span>
                          <FiSend size={15} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
