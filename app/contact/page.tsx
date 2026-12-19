import type { Metadata } from "next";
import Footer from "@/components/Footer";
import EditorialPageHero from "@/components/EditorialPageHero";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <SiteNav />
      <main className="w-full max-w-[100vw] overflow-x-clip inner-page editorial-page">
        <EditorialPageHero
          eyebrow="CONTACT"
          title="Schedule an architecture call."
          description="Start a conversation with the FaultPlane team in GitHub Discussions to request a call about your workload."
          visual="guides"
          primaryAction={{
            href: "https://github.com/FaultPlane/FaultPlane/discussions",
            label: "Request a call on GitHub",
          }}
          secondaryAction={{ href: "/quickstart", label: "Run the quickstart" }}
        />
      </main>
      <Footer />
    </>
  );
}
