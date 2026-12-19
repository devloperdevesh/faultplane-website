import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import InnerPageCTA from "@/components/InnerPageCTA";
import CopyCommand from "@/components/CopyCommand";
import EditorialPageHero from "@/components/EditorialPageHero";

export const metadata: Metadata = {
  title: "Pricing & Deployment Options",
  description:
    "Compare FaultPlane's open-source runtime, commercial protection, and deployment options.",
  alternates: { canonical: "/pricing" },
};

const tiers = [
  {
    name: "Developer Sandbox",
    price: "$0 / 14-Day Pilot",
    description:
      "Test live session recovery on a single GPU or local cluster before deploying to production.",
    bullets: [
      "Single-node live failover",
      "Runtime health and recovery telemetry",
      "Local daemon API access; provider proxy availability varies by deployment",
      "Community Slack access",
    ],
    action: "Start Sandbox",
    href: "https://app.faultplane.io/signup",
    featured: false,
  },
  {
    name: "FaultPlane Shield™ Pro",
    price: "$299/mo + $29/node",
    description:
      "Full production continuity powered by our proprietary Rust & Linux eBPF/XDP kernel engine.",
    bullets: [
      "Open-source failover benchmarks for local state transitions",
      "eBPF/XDP kernel-level overload & flood protection",
      "Runaway agent token-cap guard ($/hr limits)",
      "Hosted Control Plane & live checkpoint HUD",
      "Self-Serve Fleet Console + Priority Slack/Email Support",
    ],
    action: "Deploy Shield™ Pro",
    href: "https://app.faultplane.io/signup?plan=shield-pro",
    featured: true,
  },
  {
    name: "Enterprise Dedicated",
    price: "Custom / $2,500+ mo",
    description:
      "Dedicated kernel-tuned infrastructure for high-scale AI labs and multi-region GPU clusters.",
    bullets: [
      "Multi-region GPU cluster continuity",
      "Custom eBPF/XDP policies & air-gapped VPC",
      "Audit and access-control options defined per deployment",
      "Direct Systems Engineer Support & Custom SLA",
    ],
    action: "Book Architecture Call",
    href: "mailto:deveshchauhan00001@gmail.com?subject=FaultPlane%20Enterprise%20Pilot",
    featured: false,
  },
];

export default function CommercialPage() {
  return (
    <>
      <SiteNav />
      <main className="w-full max-w-[100vw] overflow-x-clip editorial-page">
        <EditorialPageHero
          eyebrow="COMMERCIAL AI RUNTIME"
          title={
            <>
              Keep{" "}
              <span className="editorial-accent editorial-accent-yellow">
                long-running AI sessions
              </span>{" "}
              intact.
            </>
          }
          description={
            <>
              Compare self-hosted and commercial options for session continuity,
              fleet controls, and{" "}
              <strong className="font-semibold text-[#B45309]">
                Kernel eBPF/XDP Protection
              </strong>{" "}
              on supported Linux hosts.
            </>
          }
          visual="shield"
          primaryAction={{ href: "#deployment-options", label: "Compare plans" }}
          secondaryAction={{ href: "/architecture", label: "Review architecture" }}
        />

        <section className="section pricing-roadmap scroll-mt-24" id="deployment-options">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">DEPLOYMENT OPTIONS</span>
              <h2>Start with a pilot. Scale to production.</h2>
              <p>
                Validate recovery on your workload, then choose the controls
                and support your GPU fleet requires.
              </p>
            </div>

            <div className="developer-grid commercial-tier-grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {tiers.map((tier) => (
                <article
                  className={`dev-card flex flex-col justify-between h-full text-left${tier.featured ? " pricing-featured" : ""}`}
                  key={tier.name}
                >
                  <span className="card-number">
                    {tier.featured ? "PRODUCTION" : "PLAN"}
                  </span>
                  <h3>{tier.name}</h3>
                  <p className="pricing-price">{tier.price}</p>
                  <p>{tier.description}</p>
                  <ul>
                    {tier.bullets.map((bullet) => (
                      <li key={bullet}>
                        <Check size={16} aria-hidden="true" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <a
                    className="button button-dark pricing-cta"
                    href={tier.href}
                    target={tier.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      tier.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                  >
                    {tier.action} <ArrowRight size={15} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="inner-code-panel">
          <div>
            <span className="docs-eyebrow">LOCAL VALIDATION</span>
            <h2>Confirm daemon health for deployment planning.</h2>
            <p>
              Use this health check to confirm local process and API
              availability. Pair it with deployment tests for provider
              compatibility and recovery behavior.
            </p>
          </div>
          <CopyCommand
            language="shell"
            command="curl http://localhost:8080/health"
          />
        </section>

        <section className="section section-muted scroll-mt-24">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">SESSION CONTINUITY ENGINE</span>
              <h2>Recover the session, not just the request.</h2>
              <p>
                FaultPlane observes Linux socket state, checkpoints in-flight
                agent sessions, and resumes them on healthy GPU capacity.
                FaultPlane Shield™ adds Rust and eBPF/XDP protection at the
                kernel boundary.
              </p>
            </div>

            <div className="developer-grid commercial-tier-grid items-stretch">
              <article className="dev-card flex flex-col justify-between h-full text-left">
                <span className="card-number">01</span>
                <h3>Observe</h3>
                <p>
                  Detect worker failures from socket events and runtime
                  signals.
                </p>
              </article>
              <article className="dev-card flex flex-col justify-between h-full text-left">
                <span className="card-number">02</span>
                <h3>Checkpoint</h3>
                <p>
                  Preserve the active session offset without rewriting the
                  agent.
                </p>
              </article>
              <article className="dev-card flex flex-col justify-between h-full text-left">
                <span className="card-number">03</span>
                <h3>Resume</h3>
                <p>
                  Continue execution on a healthy GPU with the last acknowledged
                  state.
                </p>
              </article>
            </div>
          </div>
        </section>
        <InnerPageCTA
          title="Validate the right deployment for your workload."
          description="Review deployment requirements and support scope for your environment, then validate the runtime from source."
        />
      </main>
      <Footer />
    </>
  );
}
