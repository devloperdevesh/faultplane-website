import type { Metadata } from "next";
import CommercialPage from "../commercial/page";

const description =
  "Compare FaultPlane's open-source runtime, commercial protection, and deployment options.";

export const metadata: Metadata = {
  title: "Pricing & Deployment Options",
  description,
  alternates: { canonical: "/pricing" },
  openGraph: {
    type: "website",
    url: "/pricing",
    siteName: "FaultPlane",
    title: "FaultPlane Pricing & Deployment Options",
    description,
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
    title: "FaultPlane Pricing & Deployment Options",
    description,
    images: ["/opengraph-image"],
  },
};

export default CommercialPage;
