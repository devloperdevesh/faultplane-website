import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Cookie Policy | FaultPlane",
  description: "How FaultPlane uses authentication cookies.",
  alternates: { canonical: "/cookies" },
};

const sections: LegalSection[] = [
  {
    heading: "1. What cookies are",
    paragraphs: [
      "Cookies are small browser files used to maintain a session or remember a setting. Similar technologies may store or access information in your browser.",
    ],
  },
  {
    heading: "2. Essential authentication cookies",
    paragraphs: [
      "The marketing website does not use advertising or third-party ad-tracking cookies. When you sign in to a FaultPlane account, the hosted authentication flow may set strictly necessary Supabase session tokens in HTTP-only cookies. These cookies support sign-in, session security, and account access; browser scripts cannot read HTTP-only cookies.",
      "The authentication service may also use security-related storage required to complete sign-in or protect a session. Cookie names, lifetimes, and exact settings can change as the authentication service evolves.",
    ],
  },
  {
    heading: "3. No advertising or analytics tracking",
    paragraphs: [
      "FaultPlane does not use third-party advertising cookies, cross-site advertising pixels, or behavioral ad profiles on this website. If this changes, we will update this Policy and provide any consent controls required by law before enabling non-essential cookies.",
    ],
  },
  {
    heading: "4. Managing cookies",
    paragraphs: [
      "You can block or delete cookies using your browser settings. Blocking essential authentication cookies may prevent account sign-in or cause sessions to stop working. Cookie controls do not remove server-side account records.",
    ],
  },
  {
    heading: "5. Contact and updates",
    paragraphs: [
      "For questions about cookies or personal data, email deveshchauhan00001@gmail.com. We may update this Policy by posting a revised version and effective date.",
    ],
  },
];

export default function CookiesPage() {
  return (
    <LegalDocument
      title="Cookie Policy"
      intro="FaultPlane uses only essential authentication cookies for account sessions and does not use third-party advertising tracking."
      sections={sections}
    />
  );
}
