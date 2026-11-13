// app/software-engineer-seoni/page.tsx
import SoftwareDevelopmentSeoniPage, { metadata as seoniMetadata } from "../software-development-seoni/page";

export const metadata = {
  ...seoniMetadata,
  alternates: {
    canonical: "https://theraazprofile.vercel.app/software-development-seoni",
  },
};

export default function SoftwareEngineerSeoniPage() {
  return <SoftwareDevelopmentSeoniPage />;
}
