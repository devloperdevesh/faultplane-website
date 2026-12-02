import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Security & GDPR | FaultPlane",
  description:
    "FaultPlane's security architecture, privacy safeguards, and vulnerability disclosure process.",
  alternates: { canonical: "/security" },
};

const sections: LegalSection[] = [
  {
    heading: "1. Security approach",
    paragraphs: [
      "FaultPlane is designed to reduce exposure of AI workload content and protect the runtime and control plane. Security capabilities depend on the product, subscription, and deployment topology; the applicable order and deployment documentation define the controls provided for a specific environment.",
    ],
  },
  {
    heading: "2. Transport and secret protection",
    paragraphs: [
      "FaultPlane-managed service endpoints use TLS 1.3 for supported connections. Secrets managed by the FaultPlane key vault are protected using AES-256-GCM. Customers operating private or self-managed components remain responsible for their own certificate, key, and storage configuration. No encryption control eliminates the need for access management and secure deployment practices.",
    ],
  },
  {
    heading: "3. Runtime isolation and data boundaries",
    paragraphs: [
      "FaultPlane Shield™ uses Linux eBPF/XDP controls at the kernel and network boundary to enforce workload protection policies in supported Linux deployments. These controls complement, and do not replace, host hardening, least-privilege access, network segmentation, or customer security controls.",
      "The runtime is designed so that prompts and model outputs remain in the customer's VPC when model traffic is routed directly from the customer's environment. We do not intentionally log those prompt or output bodies in the FaultPlane control plane. Customer-managed logging, third-party providers, and deployment-specific integrations are outside this boundary.",
    ],
  },
  {
    heading: "4. Operational safeguards",
    paragraphs: [
      "Access to systems and customer information is limited to operational needs and appropriate authorization. We use monitoring and operational procedures intended to detect and respond to service and security issues. Customers should promptly notify us of suspected compromise and protect their own credentials, keys, and deployment infrastructure.",
    ],
  },
  {
    heading: "5. GDPR and data requests",
    paragraphs: [
      "For account and website data, FaultPlane handles applicable data-subject requests as described in the Privacy Policy. For Customer Data processed on a customer's behalf, the customer is generally responsible for requests from its users; FaultPlane will provide reasonable assistance under the applicable service agreement or data processing addendum. Contact deveshchauhan00001@gmail.com for privacy questions.",
    ],
  },
  {
    heading: "6. Responsible vulnerability disclosure",
    paragraphs: [
      "We welcome good-faith reports that help protect FaultPlane and its users. Before testing, review the scope and rules in the project's SECURITY.md file. Send a concise report, reproduction steps, affected versions, and impact to deveshchauhan00001@gmail.com with “Security Vulnerability” in the subject. Please do not include live credentials or customer data, access or modify another user's data, disrupt services, or publicly disclose an unremediated issue. We will acknowledge and coordinate remediation in good faith, but do not promise a fixed response time or bounty.",
    ],
  },
  {
    heading: "7. Security commitments and updates",
    paragraphs: [
      "Unless expressly stated in an executed order or other written agreement, no certification, audit attestation, service-level commitment, or security warranty is implied by this page. Contact us before deployment for details about controls applicable to a particular plan or environment. This page may be updated as the product and controls change.",
    ],
  },
];

export default function SecurityPage() {
  return (
    <LegalDocument
      title="Security & GDPR"
      intro="Security controls vary by plan and deployment. This page summarizes FaultPlane's design principles and provides a responsible path to report vulnerabilities."
      sections={sections}
    />
  );
}
