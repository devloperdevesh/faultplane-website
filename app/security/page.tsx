import type { Metadata } from "next";
import LegalNotice from "@/components/LegalNotice";

export const metadata: Metadata = {
  title: "Security | FaultPlane",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  return (
    <LegalNotice
      title="Security"
      notice="A formal security policy and private vulnerability-disclosure channel have not yet been published."
      detail="Please do not post sensitive vulnerability details in public issues. This page will be updated when a reviewed reporting process is available."
    />
  );
}
