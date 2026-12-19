import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing use of FaultPlane software and services.",
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    url: "/terms",
    siteName: "FaultPlane",
    title: "FaultPlane Terms & Conditions",
    description: "Terms governing use of FaultPlane software and services.",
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
    title: "FaultPlane Terms & Conditions",
    description: "Terms governing use of FaultPlane software and services.",
    images: ["/opengraph-image"],
  },
};

const sections: LegalSection[] = [
  {
    heading: "1. Agreement and eligibility",
    paragraphs: [
      "These Terms & Conditions (the “Terms”) govern your access to and use of FaultPlane websites, software, documentation, and services (collectively, the “Services”). By accessing a Service, creating an account, or accepting an order, you agree to these Terms. If you act for an organization, you confirm that you may bind it, and “you” means that organization.",
      "The Services are operated under the FaultPlane name. For questions or legal notices, contact deveshchauhan00001@gmail.com. A separate signed or electronically accepted order or Master Subscription Agreement (“MSA”) may supplement these Terms; if they conflict, the MSA controls for the covered subscription.",
    ],
  },
  {
    heading: "2. Accounts and your responsibilities",
    paragraphs: [
      "You must provide accurate account information, protect your credentials, promptly notify us of suspected unauthorized access, and ensure that users on your account follow these Terms. You are responsible for your systems, configurations, backups, network access, and all activity performed through your account.",
    ],
  },
  {
    heading: "3. Open-source software and commercial licensing",
    paragraphs: [
      "The FaultPlane core components identified in the public repository are made available under the Apache License, Version 2.0. That license—not these Terms—governs your rights to those components. The Apache-2.0 license does not grant rights to the separate, proprietary FaultPlane Shield™ commercial engine, hosted control-plane features, or other materials expressly designated as commercial.",
      "Use of FaultPlane Shield™ requires a valid commercial subscription or other written license. Your subscription grants only the limited, non-exclusive, non-transferable rights stated in the applicable order or MSA. You may not copy, sublicense, resell, or reverse engineer commercial components except where applicable law does not allow that restriction.",
    ],
  },
  {
    heading: "4. Acceptable use",
    paragraphs: [
      "You may use the Services only lawfully and with systems and data you are authorized to access. You must not use them to disrupt or gain unauthorized access to systems, evade security controls, transmit malware, infringe rights, violate privacy, or interfere with another customer's service. You must not probe or test a production environment without authorization. We may restrict activity that creates a material security, legal, or operational risk.",
    ],
  },
  {
    heading: "5. Fees and subscriptions",
    paragraphs: [
      "Commercial features, subscription periods, usage limits, fees, payment terms, and renewal or cancellation rules are set out in the applicable order or MSA. Taxes are your responsibility unless the order states otherwise. If an undisputed invoice is overdue, we may suspend the affected paid Service after reasonable notice, subject to applicable law and the applicable agreement.",
    ],
  },
  {
    heading: "6. Service availability and changes",
    paragraphs: [
      "We work to keep hosted Services available, but availability may be affected by maintenance, upstream providers, customer infrastructure, security events, or force majeure. Unless an applicable order expressly includes a service level, the Services are provided without a guaranteed uptime commitment. We may update or discontinue a feature; we will use reasonable efforts to give notice of material changes to paid Services.",
    ],
  },
  {
    heading: "7. Intellectual property and your data",
    paragraphs: [
      "FaultPlane and its licensors retain all rights in the Services and related materials, except for rights expressly granted to you. You retain your rights in data and content you submit (“Customer Data”) and grant us only the limited rights needed to provide, secure, and support the Services. The Privacy Policy describes account and website data handling. Any feedback you choose to provide may be used to improve the Services without restriction or payment, excluding your confidential information.",
    ],
  },
  {
    heading: "8. Warranty, liability, and termination",
    paragraphs: [
      "To the extent permitted by law, the Services are provided “as is” and “as available,” without implied warranties of merchantability, fitness for a particular purpose, or non-infringement. Nothing in these Terms excludes a warranty or remedy that cannot legally be excluded.",
      "To the extent permitted by law, neither party is liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for lost profits, revenue, data, or goodwill. Each party's aggregate liability under these Terms will not exceed the fees paid or payable for the affected Service during the twelve months before the event giving rise to the claim. These limits do not apply where prohibited by law or to liability that cannot legally be limited.",
      "You may stop using the Services at any time. We may suspend or terminate access for a material breach not cured within a reasonable notice period, a legal requirement, or an urgent security risk. On termination, your right to use the affected commercial Services ends; open-source rights remain governed by their applicable license.",
    ],
  },
  {
    heading: "9. General",
    paragraphs: [
      "These Terms and any applicable order are the entire agreement on their subject matter and replace prior discussions on that subject. If a provision is unenforceable, the remaining provisions continue to apply. Neither party may assign these Terms without the other's consent, except as part of a merger or sale of substantially all relevant assets. Applicable law and venue will be specified in an order where agreed; otherwise, mandatory rules of applicable law remain unaffected. We may update these Terms by posting a revised version and updating the effective date; material changes to paid Services will be communicated where reasonably practicable.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms & Conditions"
      intro="These Terms explain the rules for using FaultPlane's open-source software, commercial products, and hosted Services. Review the applicable commercial order or MSA as well."
      sections={sections}
    />
  );
}
