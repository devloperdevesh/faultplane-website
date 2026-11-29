import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import CopyCommand from "@/components/CopyCommand";
import EndpointTabs from "@/components/EndpointTabs";

export const metadata: Metadata = {
  title: "FaultPlane Documentation | Quickstart",
  description:
    "Connect your AI agents to FaultPlane in 60 seconds with zero SDK changes or code rewrites.",
  alternates: { canonical: "/quickstart" },
};

export default function Quickstart() {
  return (
    <>
      <SiteNav />

      <main className="docs-page">
        <section className="docs-hero scroll-mt-24">
          <span className="docs-eyebrow">FAULTPLANE DOCS / QUICKSTART</span>
          <h1>FaultPlane Documentation</h1>
          <p>
            Connect your AI agents in 60 seconds. Zero SDK changes, zero code
            rewrites.
          </p>
        </section>

        <section className="docs-section docs-first-stream scroll-mt-24" id="send-first-stream">
          <div className="docs-section-heading">
            <span className="docs-eyebrow">THREE STEPS / NO SDK MIGRATION</span>
            <h2>Send Your First Stream</h2>
            <p>
              Start the runtime, point your existing client at its local
              endpoint, then inspect the recovery flow.
            </p>
          </div>

          <div className="docs-step-grid">
            <article className="docs-step-card docs-step-card-blue">
              <div className="docs-step-top">
                <span className="docs-step-number">01</span>
                <span className="docs-step-tag">RUNTIME</span>
              </div>
              <h3>Start the Runtime</h3>
              <p>
                Clone the runtime and start the daemon in a dedicated
                terminal. Leave it running while you configure your agent.
              </p>
              <CopyCommand
                language="shell"
                command="git clone https://github.com/devloperdevesh/FaultPlane.git && cd FaultPlane && go run ./cmd/daemon"
              />
            </article>

            <article className="docs-step-card docs-step-card-yellow">
              <div className="docs-step-top">
                <span className="docs-step-number">02</span>
                <span className="docs-step-tag">ENDPOINT</span>
              </div>
              <h3>Point Your Agent Endpoint</h3>
              <p>
                Keep your current SDK. Change only the base URL to the local
                FaultPlane endpoint.
              </p>
              <EndpointTabs />
            </article>

            <article className="docs-step-card docs-step-card-green">
              <div className="docs-step-top">
                <span className="docs-step-number">03</span>
                <span className="docs-step-tag">RECOVERY</span>
              </div>
              <h3>Verify Zero-Drop Failover</h3>
              <p>
                The Go simulator checkpoints a demo workflow, simulates a
                crash, restores the checkpoint, then continues execution. It
                does not measure token-level loss, so this walkthrough does
                not claim a zero-token-loss result.
              </p>
              <CopyCommand
                language="shell"
                command="go run ./data-plane/agent_sim"
              />
              <Link className="docs-step-link" href="/failure-lab">
                Explore the interactive Failure Lab
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </section>

        <section className="docs-section docs-deploy-section scroll-mt-24" id="deploy-anywhere">
          <div className="docs-section-heading">
            <span className="docs-eyebrow">DEPLOYMENT PATTERNS</span>
            <h2>Deploy Anywhere</h2>
            <p>
              Choose the placement that fits your infrastructure and route
              agent traffic through the same local endpoint.
            </p>
          </div>

          <div className="docs-deploy-grid">
            <article className="docs-deploy-card">
              <span className="docs-deploy-index">01 / HOST</span>
              <h3>Linux Bare-Metal</h3>
              <p>
                Run the runtime on a supported Linux host and keep the agent
                and model connection close to the transport layer.
              </p>
              <span className="docs-deploy-note">Linux kernel 5.15+ · eBPF</span>
            </article>

            <article className="docs-deploy-card">
              <span className="docs-deploy-index">02 / CONTAINERS</span>
              <h3>Docker Compose</h3>
              <p>
                Place FaultPlane and your agent on the same Compose network,
                then set the agent endpoint to the runtime service.
              </p>
              <span className="docs-deploy-note">Private service network</span>
            </article>

            <article className="docs-deploy-card">
              <span className="docs-deploy-index">03 / ORCHESTRATION</span>
              <h3>Kubernetes Cluster</h3>
              <p>
                Run the runtime alongside the workload or as an internal
                service, and route traffic over the cluster network.
              </p>
              <span className="docs-deploy-note">Cluster-internal endpoint</span>
            </article>
          </div>
        </section>

        <section className="docs-section docs-migration-section scroll-mt-24" id="migration">
          <div className="docs-section-heading">
            <span className="docs-eyebrow">MIGRATION / INCREMENTAL CUTOVER</span>
            <h2>Moving from Standard Gateways</h2>
          </div>

          <div className="docs-migration-card">
            <div className="docs-migration-copy">
              <span className="docs-migration-step">01 / KEEP YOUR STACK</span>
              <p>
                Keep your existing model SDKs in place. Dual-route staging
                traffic through FaultPlane first, then cut over production
                agents with zero downtime.
              </p>
            </div>
            <div className="docs-migration-aside">
              <span>NO SDK REWRITE</span>
              <strong>Stage first. Cut over when ready.</strong>
              <Link href="/architecture">
                Review the architecture <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <p className="docs-footnote">
          Commands and deployment patterns may depend on the runtime release
          and your local environment. Review the repository before production
          rollout.
        </p>
      </main>

      <Footer />
    </>
  );
}