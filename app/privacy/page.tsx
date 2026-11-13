// app/privacy/page.tsx
import PrivacyPolicyPage, { metadata as privacyMetadata } from "../privacy-policy/page";

export const metadata = {
  ...privacyMetadata,
  alternates: {
    canonical: "https://theraazprofile.vercel.app/privacy-policy",
  },
};

export default function PrivacyPage() {
  return <PrivacyPolicyPage />;
}
