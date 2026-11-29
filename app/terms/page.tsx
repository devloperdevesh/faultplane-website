import type { Metadata } from "next";
import LegalNotice from "@/components/LegalNotice";

export const metadata: Metadata = {
  title: "Terms of Service | FaultPlane",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalNotice
      title="Terms of Service"
      notice="Complete Terms of Service have not yet been published."
      detail="This pre-launch notice is not a contract and does not establish terms for a hosted service. Review the applicable terms before relying on any FaultPlane service."
    />
  );
}
