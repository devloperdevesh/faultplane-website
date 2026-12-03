import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const siteUrl = "https://faultplane-website.vercel.app";
const siteDescription =
  "FaultPlane pairs an Apache-2.0 Go session runtime with a commercial Rust eBPF/XDP protection layer, focusing on Linux socket health, checkpointing, and recovery coordination for AI workloads.";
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
  metadataBase: new URL("https://faultplane-website.vercel.app"),

  title: {
    default:
      "FaultPlane — OS-Boundary Session Continuity for AI Agents",
    template: "%s | FaultPlane",
  },

  description:
    siteDescription,

  applicationName: "FaultPlane",

  keywords: [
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
      url: "https://github.com/devloperdevesh/FaultPlane",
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
    title:
      "FaultPlane — OS-Boundary Session Continuity for AI Agents",
    description: siteDescription,
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        type: "image/png",
        alt: "FaultPlane",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "FaultPlane — OS-Boundary Session Continuity for AI Agents",
    description: siteDescription,
    images: ["/icon.png"],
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
      logo: `${siteUrl}/icon.png`,
      sameAs: [
        "https://github.com/devloperdevesh/FaultPlane",
        "https://www.linkedin.com/company/faultplane/",
      ],
    },
    {
      "@type": "WebSite",
      name: "FaultPlane",
      url: siteUrl,
      description: siteDescription,
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "FaultPlane",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux",
      description: siteDescription,
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      offers: {
        "@type": "Offer",
        name: "FaultPlane Shield™ Pro",
        price: "299",
        priceCurrency: "USD",
        url: "https://faultplane.vercel.app/login",
        category: "Commercial subscription",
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
      codeRepository: "https://github.com/devloperdevesh/FaultPlane",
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
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>

      <body className="w-full max-w-[100vw] overflow-x-hidden antialiased selection:bg-blue-100 selection:text-blue-900">
        {children}
      </body>
    </html>
  );
}