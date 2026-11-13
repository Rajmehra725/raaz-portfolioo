// app/about/page.tsx
import AboutRajMehraPage, { metadata as aboutMetadata } from "../about-raj-mehra/page";

export const metadata = {
  ...aboutMetadata,
  alternates: {
    canonical: "https://theraazprofile.vercel.app/about-raj-mehra",
  },
};

export default function AboutPage() {
  return <AboutRajMehraPage />;
}
