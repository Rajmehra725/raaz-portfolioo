// app/biography/layout.tsx
import React from "react";
import "./biography.css";

export default function BiographyLayout({ children }: { children: React.ReactNode }) {
  return <div className="bio-shell bio-sans">{children}</div>;
}
