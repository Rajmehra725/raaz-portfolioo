// app/page.tsx
"use client";

import React from "react";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import ProjectsSection from "@/components/ProjectsSection";
import ProcessSection from "@/components/ProcessSection";
import ExperienceSection from "@/components/ExperienceSection";
import GallerySection from "@/components/GallerySection";
import FaqSection from "@/components/FaqSection";
import ContactExperience from "@/components/ContactExperience";

export default function Home() {
  return (
    <main className="relative bg-[#05070D] text-[#F8FAFC] selection:bg-[#2563EB] selection:text-white">
      {/* 1. Hero Section — Highest Priority Visual Centerpiece with 3D Compositing */}
      <HeroSection />

      {/* 2. Trust and Introduction & Magazine Editorial About Section */}
      <AboutSection />

      {/* 3. The 8 Specialized Development Services */}
      <ServicesSection />

      {/* 4. Interactive Technology Matrix & Capabilities */}
      <ExpertiseSection />

      {/* 5. Featured Software Showcase & Production Case Studies */}
      <ProjectsSection />

      {/* 6. 6-Phase Development Workflow & Process */}
      <ProcessSection />

      {/* 7. Trajectory & Career Experience Timeline */}
      <ExperienceSection />

      {/* 8. Curated Apple-Inspired Photo Gallery Preview */}
      <GallerySection />

      {/* 9. Comprehensive FAQ & Search Answer Engine (AEO) */}
      <FaqSection />

      {/* 9. Contact Experience Hub & Functional Inquiry Form */}
      <ContactExperience />
    </main>
  );
}
