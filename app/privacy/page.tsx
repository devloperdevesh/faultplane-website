import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How FaultPlane handles account, service, and website data.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    url: "/privacy",
    siteName: "FaultPlane",
    title: "FaultPlane Privacy Policy",
    description: "How FaultPlane handles account, service, and website data.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "FaultPlane — Keep AI Agents Running Through Server Failures.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FaultPlane Privacy Policy",
    description: "How FaultPlane handles account, service, and website data.",
    images: ["/opengraph-image"],
  },
};

const sections: LegalSection[] = [
  {
    heading: "1. Scope and controller",
    paragraphs: [
      "This Privacy Policy describes how FaultPlane handles personal data when you visit our website, create or use a control-plane account, contact us, or use a FaultPlane-managed service. For those activities, FaultPlane acts as the controller of account and website data. When we process Customer Data on a customer's instructions, the customer is generally the controller and FaultPlane acts as a processor under the applicable service agreement.",
    ],
  },
  {
    heading: "2. Data we handle",
    paragraphs: [
      "Depending on the feature you use, we may handle account and OAuth metadata such as email address, identity-provider subject and provider name, display name, account and authentication timestamps, organization membership, and support correspondence. We may also receive basic service and security metadata such as request time, service status, and diagnostic events needed to operate, protect, and troubleshoot the control plane.",
      "FaultPlane's runtime architecture is designed so that prompts and model outputs remain within the customer's VPC and are not sent to or stored by the FaultPlane control plane. This applies when the customer deploys and configures the runtime to route model traffic directly from its environment. Customer-side logs, third-party model providers, integrations, and configurations outside FaultPlane's control may handle that content under their own terms.",
    ],
  },
  {
    heading: "3. How we use data",
    items: [
      "Create and administer accounts, authenticate users, and provide requested features.",
      "Operate, secure, maintain, and troubleshoot the Services, including abuse prevention and service communications.",
      "Respond to questions, provide support, comply with law, and protect legal rights.",
      "Understand aggregate service performance; we do not use customer prompts or model outputs to train models.",
    ],
  },
  {
    heading: "4. Legal bases for European users",
    paragraphs: [
      "Where the GDPR or UK GDPR applies, we rely on contract necessity to provide requested account and service features, legitimate interests to secure and improve service operations, consent where required, and legal obligations where applicable. You may object to processing based on legitimate interests and withdraw consent at any time where processing relies on consent.",
    ],
  },
  {
    heading: "5. Providers and international transfers",
    paragraphs: [
      "We use service providers to support hosting, authentication, and communications. The hosted control plane may use Supabase for account and authentication metadata and OAuth providers selected by the user. Providers process data under their own terms and our applicable service-provider arrangements. We do not sell personal data or share it for third-party advertising.",
      "Providers may process data in countries outside your own. Where required, we use an applicable transfer mechanism, such as Standard Contractual Clauses, and appropriate supplementary measures. Contact us for information about relevant safeguards.",
    ],
  },
  {
    heading: "6. Security and retention",
    paragraphs: [
      "We use technical and organizational measures intended to protect account and service data, including encryption in transit and at rest where supported by the applicable service and deployment. No method of transmission or storage is completely secure. We retain personal data for as long as needed for the purposes described here, to provide the Services, meet legal obligations, resolve disputes, and enforce agreements; retention periods vary by data type and configuration.",
    ],
  },
  {
    heading: "7. Your rights and choices",
    paragraphs: [
      "Depending on your location, you may have the right to access, correct, delete, restrict, or receive a copy of your personal data; object to processing; withdraw consent; and lodge a complaint with a supervisory authority. You may exercise applicable rights by emailing deveshchauhan00001@gmail.com. We may need to verify your identity and will respond within the period required by law. If we process data on behalf of a customer, direct your request to that customer.",
    ],
  },
  {
    heading: "8. Children and changes",
    paragraphs: [
      "The Services are intended for business and developer use and are not directed to children. We do not knowingly collect personal data from children in violation of applicable law. We may update this Policy by posting a revised version with a new effective date; material changes will be communicated where required.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      intro="We collect the minimum account and operational data needed to provide FaultPlane. Prompts and model outputs are designed to remain in your environment rather than pass through the FaultPlane control plane."
      sections={sections}
    />
  );
}
