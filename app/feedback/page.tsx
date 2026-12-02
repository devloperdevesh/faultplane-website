import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/feedback" },
};

export default function Feedback() {
  return (
    <>
      <SiteNav />

      <main className="inner-page">
        <section className="inner-hero scroll-mt-24">
          <div className="section-label">FEEDBACK</div>
          <h1>
            Help shape
            <span>FaultPlane.</span>
          </h1>
          <p>
            Found a bug, have an integration idea, or want to try the runtime
            against a real workload?
          </p>
        </section>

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