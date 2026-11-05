// app/page.tsx
"use client";

import React from "react";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ServicesSection from "@/components/ServicesSection";
import FaqSection from "@/components/FaqSection";
import ContactExperience from "@/components/ContactExperience";

export default function Home() {
  return (
    <main className="relative bg-[#05070D] text-[#F5F7FF] selection:bg-[#1677FF] selection:text-white">
      {/* 1. Hero Section — Highest Priority Visual Centerpiece with 3D Compositing */}
      <HeroSection />

      {/* 2. Magazine-Inspired Editorial About Section */}
      <AboutSection />

      {/* 3. Interactive Technology Matrix & Capabilities */}
      <ExpertiseSection />

      {/* 4. Cinematic Projects Showcase & Production Case Studies */}
      <ProjectsSection />

      {/* 5. Trajectory & Career Experience Timeline */}
      <ExperienceSection />

      {/* 6. Specialized Development Services */}
      <ServicesSection />

      {/* 7. Comprehensive FAQ & Search Answer Engine */}
      <FaqSection />

      {/* 8. Contact Experience Hub & Functional Inquiry Form */}
      <ContactExperience />
    </main>
  );
}
