import type { Metadata } from "next";
import Footer from "@/components/Footer";
import GuideCards from "@/components/GuideCards";
import SiteNav from "@/components/SiteNav";
import InnerPageCTA from "@/components/InnerPageCTA";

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
      <main className="guide-directory editorial-page">
        <section className="guide-directory-intro">
          <span className="docs-eyebrow">FAULTPLANE / ENGINEERING GUIDES</span>
          <h1>
            Engineering guides for resilient{" "}
            <span className="editorial-accent editorial-accent-green">
              AI workloads
            </span>
            .
          </h1>
          <p>
            Practical notes on failure recovery, runtime architecture, and
            production safeguards. Each guide separates design guidance from
            what has been measured in a specific environment.
          </p>
        </section>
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
