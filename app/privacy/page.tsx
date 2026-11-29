import type { Metadata } from "next";
import LegalNotice from "@/components/LegalNotice";

export const metadata: Metadata = {
  title: "Privacy Policy | FaultPlane",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalNotice
      title="Privacy Policy"
      notice="A complete Privacy Policy has not yet been published."
      detail="This pre-launch notice is not a complete statement of data practices. Review a full policy before submitting personal information to any FaultPlane service."
    />
  );
}
