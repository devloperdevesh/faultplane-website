import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import GlobalVisualEffects from "../components/GlobalVisualEffects";
import "./globals.css";

const siteUrl = "https://faultplane.io";
const siteDescription =
  "Open-source recovery layer for long-running AI agents. Preserves verified execution progress and resumes supported OpenAI-compatible workloads across worker failures with a 1-line base_url swap.";
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://faultplane.io"),

  title: {
    default: "FaultPlane — Crash Recovery & Session Continuity for AI Agents",
    template: "%s | FaultPlane",
  },

  description: siteDescription,

  applicationName: "FaultPlane",

  keywords: [
    "AI agent crash recovery",
    "LLM stream failover",
    "OpenAI proxy failover",
    "LangGraph recovery",
    "self-hosted AI runtime",
    "infrastructure resilience",
    "AI infrastructure",
    "AI agent failover",
    "LLM stream reliability",
    "LLM stream recovery",
    "zero-intrusion transport proxy",
    "zero-intrusion transport runtime",
    "Linux eBPF AI runtime",
    "prevent LLM token waste",
    "GPU cluster protection",
    "AI workloads",
    "runtime resilience",
    "FaultPlane Shield",
    "eBPF",
    "XDP admission control",
    "Linux eBPF runtime protection",
    "stateful AI agent session continuity",
    "kernel-level agent checkpointing",
    "Linux",
    "Go",
    "fault tolerance",
    "distributed systems",
    "OpenTelemetry",
  ],

  authors: [
    {
      name: "FaultPlane",
      url: "https://github.com/FaultPlane/FaultPlane",
    },
  ],

  creator: "FaultPlane",
  publisher: "FaultPlane",
  category: "technology",

  alternates: {
    canonical: new URL("/", siteUrl).toString(),
  },

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },

  openGraph: {
    type: "website",
    url: "/",
    siteName: "FaultPlane",
    title: "FaultPlane — Crash Recovery & Session Continuity for AI Agents",
    description: siteDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "FaultPlane — Keep AI Agents Running Through Server Failures.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "FaultPlane — Crash Recovery & Session Continuity for AI Agents",
    description: siteDescription,
    images: ["/opengraph-image"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "FaultPlane",
      url: siteUrl,
      logo: `${siteUrl}/logo/logo.png`,
      sameAs: [
        "https://github.com/FaultPlane",
        "https://www.linkedin.com/company/faultplane",
        "https://x.com/FaultPlane",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "FaultPlane",
      url: siteUrl,
      description: siteDescription,
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "FaultPlane",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux, macOS, Windows",
      softwareVersion: "0.1.0",
      description: siteDescription,
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: "Commercial tier",
          value: "FaultPlane Shield™ Pro",
        },
        {
          "@type": "PropertyValue",
          name: "Community runtime license",
          value: "Apache-2.0",
        },
      ],
      codeRepository: "https://github.com/FaultPlane/FaultPlane",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body className="w-full max-w-[100vw] overflow-x-hidden antialiased selection:bg-blue-100 selection:text-blue-900">
        <GlobalVisualEffects />
        {children}
      </body>
    </html>
  );
}