import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Master Subscription Agreement | FaultPlane",
  description:
    "Commercial subscription terms for FaultPlane Shield and Enterprise deployments.",
  alternates: { canonical: "/msa" },
};

const sections: LegalSection[] = [
  {
    heading: "1. Agreement and orders",
    paragraphs: [
      "This Master Subscription Agreement (“Agreement”) governs commercial subscriptions to FaultPlane Shield™ Pro and Enterprise Dedicated services supplied under an order accepted by FaultPlane and the customer (“Customer”). The order identifies the subscribed products, subscription period, fees, deployment scope, and any service levels. This Agreement takes effect when the parties accept an order or otherwise agree to it in writing. If an order conflicts with this Agreement, the order controls for that subscription.",
      "The FaultPlane core software is separately licensed under Apache License 2.0. This Agreement applies to commercial software, services, and support identified in an order, and does not replace the Apache-2.0 license.",
    ],
  },
  {
    heading: "2. Subscription and deployment",
    paragraphs: [
      "Subject to payment and compliance with this Agreement, FaultPlane grants Customer a limited, non-exclusive, non-transferable right during the subscription term to use the commercial products for Customer's internal business operations, within the quantities and deployment scope in the order. Shield™ Pro may include access to the hosted control plane and commercial runtime features. Enterprise Dedicated may include a dedicated GPU-cluster deployment in Customer's VPC or another agreed environment. Exact deployment boundaries, infrastructure ownership, support, and service levels must be stated in the order.",
      "Customer is responsible for its infrastructure, identity and access management, network policies, backups, and authorized users. Customer must not exceed licensed limits, sublicense or resell the commercial products, or reverse engineer them except where applicable law does not permit that restriction.",
    ],
  },
  {
    heading: "3. Fees, term, and suspension",
    paragraphs: [
      "Customer will pay the fees and applicable taxes stated in the order. The order governs billing frequency, renewal, and cancellation. Fees are non-refundable except as stated in the order or required by law. FaultPlane may suspend an affected service after notice for material non-payment, a material breach, an urgent security threat, or a legal requirement; where practicable, FaultPlane will provide an opportunity to remedy the issue.",
    ],
  },
  {
    heading: "4. Customer data and confidentiality",
    paragraphs: [
      "Customer retains all rights in Customer Data. Customer grants FaultPlane a limited right to process Customer Data only as necessary to provide, secure, and support the subscribed services. The parties will use reasonable safeguards to protect confidential information and will use it only to perform this Agreement. Each party may disclose information if required by law, where legally permitted after providing notice.",
      "FaultPlane's runtime is designed to keep prompts and model outputs inside Customer's VPC when deployed and configured for direct customer-side model routing. Customer remains responsible for confirming the data flow of its deployment, integrations, and model providers. Further processing terms may be set out in a data processing addendum.",
    ],
  },
  {
    heading: "5. Intellectual property",
    paragraphs: [
      "FaultPlane and its licensors own the commercial software, hosted services, documentation, and related technology, including all improvements, excluding Customer Data and third-party materials. Customer receives only the subscription rights expressly granted in this Agreement. Customer owns its Customer Data and grants no broader rights than those stated here. Each party retains its pre-existing intellectual property. Feedback may be used by FaultPlane without restriction, provided it does not include Customer's confidential information.",
    ],
  },
  {
    heading: "6. Warranties and disclaimers",
    paragraphs: [
      "Each party represents that it has authority to enter this Agreement. Any product-specific warranty or service commitment must be stated in an order. Except for express written commitments and to the extent permitted by law, commercial products are provided “as is” and “as available,” without implied warranties including merchantability, fitness for a particular purpose, or non-infringement.",
    ],
  },
  {
    heading: "7. Liability",
    paragraphs: [
      "To the extent permitted by law, neither party will be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or loss of profits, revenue, goodwill, or data. Each party's aggregate liability arising out of this Agreement will not exceed the fees paid or payable under the affected order during the twelve months before the event giving rise to liability. These exclusions and limits do not apply to liability that cannot legally be limited, or to any higher cap expressly stated in an order.",
    ],
  },
  {
    heading: "8. Termination and effect",
    paragraphs: [
      "Either party may terminate this Agreement or an affected order for a material breach that remains uncured thirty days after written notice, or immediately if the breach cannot be cured. Either party may terminate if the other becomes insolvent, subject to applicable law. On expiration or termination, subscription rights end and Customer must stop using the commercial products. At Customer's request, FaultPlane will provide a reasonable export or deletion path for Customer Data as described in the order or applicable data processing terms, subject to legal retention requirements.",
    ],
  },
  {
    heading: "9. General terms",
    paragraphs: [
      "Neither party is responsible for delay caused by events beyond its reasonable control. Neither party may assign this Agreement without consent, except to an affiliate or successor in a merger or sale of substantially all relevant assets. This Agreement, its orders, and any data processing addendum form the entire agreement for the commercial subscription. Amendments must be in writing. If a provision is unenforceable, the rest remains in effect. Governing law and venue will be specified in the order where agreed; otherwise, mandatory applicable law applies.",
    ],
  },
];

export default function MsaPage() {
  return (
    <LegalDocument
      title="Master Subscription Agreement"
      intro="This Agreement sets the baseline commercial terms for FaultPlane Shield™ Pro and Enterprise Dedicated deployments. An accepted order specifies the products, pricing, term, and deployment commitments."
      sections={sections}
    />
  );
}
