import type { Metadata } from "next";
import Footer from "@/components/Footer";
import GuideCards from "@/components/GuideCards";
import SiteNav from "@/components/SiteNav";
import InnerPageCTA from "@/components/InnerPageCTA";
import EditorialPageHero from "@/components/EditorialPageHero";

export const metadata: Metadata = {
  title: "Engineering Guides | FaultPlane",
  description:
    "Practical guides to AI agent failover, live stream recovery, and runtime cost controls.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <SiteNav />
      <main className="w-full max-w-[100vw] overflow-x-clip guide-directory editorial-page">
        <EditorialPageHero
          eyebrow="FAULTPLANE / ENGINEERING GUIDES"
          title={
            <>
              Engineering guides for resilient{" "}
              <span className="editorial-accent editorial-accent-green">
                AI workloads
              </span>
              .
            </>
          }
          description="Explore practical guidance on failure recovery, runtime architecture, and production safeguards."
          visual="guides"
          primaryAction={{ href: "/quickstart", label: "Try the runtime" }}
          secondaryAction={{ href: "/architecture", label: "Explore architecture" }}
        />
        <GuideCards showHeading={false} />
        <InnerPageCTA
          title="Take the next step from guide to deployment."
          description="Start with the local runtime or inspect the source and verify how it fits your workload."
        />
      </main>
      <Footer />
    </>
  );
}
