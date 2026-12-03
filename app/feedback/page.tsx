import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import EditorialPageHero from "@/components/EditorialPageHero";

export const metadata: Metadata = {
  alternates: { canonical: "/feedback" },
};

export default function Feedback() {
  return (
    <>
      <SiteNav />

      <main className="w-full max-w-[100vw] overflow-x-clip inner-page editorial-page">
        <EditorialPageHero
          eyebrow="FEEDBACK"
          title={
            <>
              Help shape{" "}
              <span className="editorial-accent editorial-accent-green">
                FaultPlane.
              </span>
            </>
          }
          description="Share a bug report, request a capability, or try the runtime against a real workload."
          visual="guides"
          primaryAction={{
            href: "https://github.com/devloperdevesh/FaultPlane/issues",
            label: "Share feedback",
          }}
          secondaryAction={{ href: "/quickstart", label: "Try the runtime" }}
        />

        <section className="feedback-grid items-stretch scroll-mt-24">
          <a
            className="feedback-card h-full flex flex-col justify-between"
            href="https://github.com/devloperdevesh/FaultPlane/issues"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>01</span>
            <h2>Report a problem</h2>
            <p>Share reproduction steps, logs, and the environment.</p>
            <b>Open GitHub issue -&gt;</b>
          </a>

          <a
            className="feedback-card h-full flex flex-col justify-between"
            href="https://github.com/devloperdevesh/FaultPlane/issues"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>02</span>
            <h2>Request a capability</h2>
            <p>Tell us about the workload or resilience behaviour you need.</p>
            <b>Request a feature -&gt;</b>
          </a>

          <Link
            href="/quickstart"
            className="feedback-card h-full flex flex-col justify-between"
          >
            <span>03</span>
            <h2>Try the runtime</h2>
            <p>Run FaultPlane locally and tell us what you discover.</p>
            <b>Start building -&gt;</b>
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}