// app/contact/page.tsx
"use client";

import React from "react";
import ContactExperience from "@/components/ContactExperience";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#05070D] text-[#F5F7FF] pt-12 sm:pt-16 pb-12">
      <ContactExperience />
    </main>
  );
}
