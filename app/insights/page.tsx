// app/insights/page.tsx
import BlogIndexPage, { metadata as blogMetadata } from "../blog/page";

export const metadata = {
  ...blogMetadata,
  alternates: {
    canonical: "https://theraazprofile.vercel.app/blog",
  },
};

export default function InsightsPage() {
  return <BlogIndexPage />;
}
