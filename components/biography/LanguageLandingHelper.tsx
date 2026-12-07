// components/biography/LanguageLandingHelper.tsx
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { FiCompass } from "react-icons/fi";

export default function LanguageLandingHelper() {
  const router = useRouter();

  const handleAutoDetect = () => {
    const lang =
      typeof navigator !== "undefined" &&
      navigator.language?.toLowerCase().startsWith("hi")
        ? "hi"
        : "en";
    router.push(`/biography/${lang}`);
  };

  return (
    <button
      type="button"
      onClick={handleAutoDetect}
      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bio-btn-outline text-xs sm:text-sm font-medium cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B]"
    >
      <FiCompass size={15} className="text-[#D4AF37]" />
      <span>Open Recommended Browser Language Edition</span>
    </button>
  );
}
