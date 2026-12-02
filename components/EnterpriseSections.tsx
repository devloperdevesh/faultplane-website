import Link from "next/link";
import { Activity, ArrowRight, Cpu, Layers3, Terminal } from "lucide-react";

const benefits = [
  {
    title: "Fast Live Failover",
    color: "#1A73E8",
    description:
      "Built to sustain long-running agent streams across Spot GPU preemptions and upstream worker crashes.",
  },
  {
    title: "Framework-Aware Architecture",
    color: "#34A853",
    description:
      "Keep agent-framework choices separate from runtime design; provider routing requires a compatible gateway endpoint.",
  },
  {
    title: "VPC-First Data Privacy",
    color: "#1A73E8",
    description:
      "Designed for customer-side model routing so prompts and outputs can remain inside your private network. Confirm your deployment and provider data paths.",
  },
  {
    title: "OpenTelemetry Native",
    color: "#EA4335",
    description:
      "Export recovery traces and runtime events through OpenTelemetry to the observability backend you choose.",
  },
  {
    title: "Kernel-Level Cost & Flood Guard",
    color: "#B45309",
    description:
      "FaultPlane Shield™ combines Rust and Linux eBPF/XDP protections with configurable spend controls in supported deployments.",
  },
  {
    title: "Direct Systems Engineer Support",
    color: "#34A853",
    description:
      "Commercial customers can discuss architecture with the runtime team; confirm support scope and availability in your order.",
  },
];

export function EngineeringProof() {
  return (
    <section className="enterprise-proof-section">
      <div
        className="enterprise-proof-frame max-w-[1280px] mx-auto rounded-2xl p-[1.5px] bg-gradient-to-r from-[#1A73E8] via-[#EA4335] to-[#34A853]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #1A73E8 0%, #EA4335 34%, #FBBC04 67%, #34A853 100%)",
        }}
      >
        <div className="enterprise-proof-card bg-white rounded-[14.5px] p-8 sm:p-12">
          <div className="enterprise-proof-label">
            WHY TEAMS TRUST FAULTPLANE
            <span>ENGINEERING NOTE · PUBLIC BENCHMARK SOURCE</span>
          </div>
          <h2 className="tracking-[-0.03em]">
            Designed to preserve agent work when a live connection fails.
          </h2>
          <p className="enterprise-proof-statement">
            FaultPlane&apos;s architecture targets the OS socket boundary: detect a broken
            upstream path, select a healthy standby, and restore from recorded
            stream state. Validate the recovery path and API compatibility in
            the deployment you intend to run.
          </p>
          <div className="enterprise-proof-attribution">
            <strong>Evidence: FaultPlane open-source repository</strong>
            <span>
              Open-source benchmarks measure local state transitions; pair
              them with stream-continuity tests to assess token outcomes.
            </span>
          </div>
          <a
            className="enterprise-proof-link"
            href="https://github.com/devloperdevesh/FaultPlane/blob/main/pkg/failover/bench_test.go"
            target="_blank"
            rel="noopener noreferrer"
          >
            Inspect benchmark code on GitHub <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function BenefitsGrid() {
  return (
    <section className="enterprise-benefits-section">
      <div className="enterprise-section-inner max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="enterprise-section-heading">
          <span className="section-kicker">BENEFITS</span>
          <h2 className="tracking-[-0.03em]">
            Built for Scale, Designed for Reliability
          </h2>
        </div>
        <div className="enterprise-benefits-grid items-stretch">
          {benefits.map((benefit) => (
            <article
              className="enterprise-benefit-card h-full flex flex-col justify-between"
              key={benefit.title}
            >
              <span
                className="enterprise-benefit-mark"
                style={{ backgroundColor: benefit.color }}
                aria-hidden="true"
              />
              <h3 style={{ color: benefit.color }}>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BottomConversionBanner() {
  return (
    <section className="bottom-conversion-section" aria-labelledby="bottom-conversion-title">
      <div className="bottom-conversion-card max-w-[1280px] mx-auto rounded-2xl bg-[#FAFAFA] border border-zinc-200 p-10 sm:p-14">
        <div className="bottom-conversion-layout">
          <div className="bottom-conversion-copy">
            <span className="section-kicker">
              START WITH THE OPEN-SOURCE RUNTIME
            </span>
            <h2 className="tracking-[-0.03em]" id="bottom-conversion-title">
              Keep Your Agents Alive. Worry Less.
            </h2>
            <p>
              Start free with our Apache-2.0 Go runtime, or discuss FaultPlane
              Shield™ for production multi-GPU clusters.
            </p>
            <div className="bottom-conversion-actions">
              <a
                className="bottom-conversion-primary transition-buttery"
                href="https://faultplane.vercel.app/signup"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Started Free <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                className="bottom-conversion-secondary"
                href="mailto:deveshchauhan00001@gmail.com?subject=FaultPlane%20Architecture%20Call"
              >
                Book Architecture Call
              </a>
              <Link className="bottom-conversion-docs" href="/quickstart">
                Quickstart Docs <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            className="bottom-conversion-visual"
            role="img"
            aria-label="Illustrative architecture: an existing AI agent connects through the FaultPlane Go runtime to a pool of GPU workers."
          >
            <div className="bottom-conversion-visual-header">
              <span>FAULTPLANE / RUNTIME MAP</span>
              <span className="bottom-conversion-visual-status">
                <i aria-hidden="true" />
                DESIGN VIEW
              </span>
            </div>
            <div className="bottom-conversion-flow">
              <div className="bottom-conversion-node bottom-conversion-agent">
                <span className="bottom-conversion-node-icon">
                  <Terminal size={16} aria-hidden="true" />
                </span>
                <span>
                  <strong>AI agent</strong>
                  <small>existing workload</small>
                </span>
              </div>
              <span className="bottom-conversion-connector" aria-hidden="true">
                <i />
              </span>
              <div className="bottom-conversion-node bottom-conversion-runtime">
                <div className="bottom-conversion-runtime-label">
                  <Layers3 size={15} aria-hidden="true" />
                  GO SESSION RUNTIME
                </div>
                <strong>FaultPlane</strong>
                <small>Detect · checkpoint · recover</small>
              </div>
              <span className="bottom-conversion-connector" aria-hidden="true">
                <i />
              </span>
              <div className="bottom-conversion-workers">
                <span>GPU WORKER POOL</span>
                <div>
                  <span>
                    <Cpu size={13} aria-hidden="true" />
                    worker-01
                    <i aria-hidden="true" />
                  </span>
                  <span>
                    <Cpu size={13} aria-hidden="true" />
                    worker-02
                    <i aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
            <div className="bottom-conversion-visual-footer">
              <span>
                <Activity size={13} aria-hidden="true" />
                Runtime signals
              </span>
              <span>Illustrative · deployment-dependent</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
