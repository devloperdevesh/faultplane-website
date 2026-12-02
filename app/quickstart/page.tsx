import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import CopyCommand from "@/components/CopyCommand";
import EndpointTabs from "@/components/EndpointTabs";

export const metadata: Metadata = {
  title: "FaultPlane Documentation | Quickstart",
  description:
    "Build and run the FaultPlane Go daemon, check its local HTTP API, and inspect the workflow recovery demo.",
  alternates: { canonical: "/quickstart" },
};

export default function Quickstart() {
  return (
    <>
      <SiteNav />

      <main className="docs-page editorial-page">
        <section className="docs-hero scroll-mt-24">
          <span className="docs-eyebrow">FAULTPLANE DOCS / QUICKSTART</span>
          <h1>
            Build, run, and inspect{" "}
            <span className="editorial-accent editorial-accent-blue">
              FaultPlane
            </span>
            .
          </h1>
          <p>
            Start the Go daemon, verify its registered local API routes, and
            run the checkpoint demonstration.
          </p>
        </section>

        <section className="docs-section docs-first-stream scroll-mt-24" id="send-first-stream">
          <div className="docs-section-heading">
            <span className="docs-eyebrow">THREE STEPS / LOCAL DEVELOPMENT</span>
            <h2>Run the local runtime</h2>
            <p>
              The current daemon registers management and telemetry routes.
              It does not expose an OpenAI-compatible <code>/v1</code> chat
              completions endpoint.
            </p>
          </div>

          <div className="docs-step-grid">
            <article className="docs-step-card docs-step-card-blue">
              <div className="docs-step-top">
                <span className="docs-step-number">01</span>
                <span className="docs-step-tag">RUNTIME</span>
              </div>
              <h3>Clone &amp; start the Go runtime</h3>
              <p>
                Build the repository, then start the daemon. The default
                listener uses port 8080; keep this terminal running.
              </p>
              <CopyCommand
                language="shell"
                command="git clone https://github.com/devloperdevesh/FaultPlane.git && cd FaultPlane && go build ./... && go run ./cmd/daemon"
              />
            </article>

            <article className="docs-step-card docs-step-card-yellow">
              <div className="docs-step-top">
                <span className="docs-step-number">02</span>
                <span className="docs-step-tag">ENDPOINT</span>
              </div>
              <h3>Check the local HTTP API</h3>
              <p>
                Use one of the source-registered daemon routes below. These
                examples do not configure a model-provider SDK.
              </p>
              <EndpointTabs />
            </article>

            <article className="docs-step-card docs-step-card-green">
              <div className="docs-step-top">
                <span className="docs-step-number">03</span>
                <span className="docs-step-tag">RECOVERY</span>
              </div>
              <h3>Run the workflow recovery demo</h3>
              <p>
                This Go simulator executes a sample workflow, saves a
                checkpoint, simulates an agent crash, restores the saved
                step, and continues. It is not a live socket, eBPF, or GPU
                worker failover test.
              </p>
              <CopyCommand
                language="shell"
                command="go run ./data-plane/agent_sim"
              />
              <div className="docs-simulator-output">
                <span>OUTPUT FROM THE GO SIMULATOR</span>
                <pre>
                  <code>{`=== AgentMesh Recovery Demo ===
[Agent] executed step 1
[Agent] executed step 2
[Checkpoint] saved at step 2
[Agent] executed step 3
[Crash] agent execution stopped
[Recovery] restored checkpoint step 2
[Agent] executed step 3
=== Workflow Completed ===`}</code>
                </pre>
              </div>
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
              <span className="docs-deploy-note">Linux daemon · configured host and port</span>
            </article>

            <article className="docs-deploy-card">
              <span className="docs-deploy-index">02 / CONTAINERS</span>
              <h3>Docker Compose</h3>
              <p>
                Place FaultPlane and your agent on the same Compose network,
                then set the agent endpoint to the runtime service.
              </p>
              <span className="docs-deploy-note">Use a cluster-internal listener</span>
            </article>

            <article className="docs-deploy-card">
              <span className="docs-deploy-index">03 / ORCHESTRATION</span>
              <h3>Kubernetes Cluster</h3>
              <p>
                Run the runtime alongside the workload or as an internal
                service, and route traffic over the cluster network.
              </p>
              <span className="docs-deploy-note">Review deployment requirements</span>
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
                Review the actual gateway routes and authentication
                requirements before connecting workloads. Test changes in
                staging and confirm provider and protocol compatibility.
              </p>
            </div>
            <div className="docs-migration-aside">
              <span>LOCAL API</span>
              <strong>Verify routes before integrating workloads.</strong>
              <Link href="/docs">
                Open the API reference <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <p className="docs-footnote">
          The documented routes and simulator reflect the public Go runtime
          source. API capabilities and deployment options can vary by release.
        </p>

        <section className="quickstart-cta-card">
          <div>
            <span className="docs-eyebrow">CONTINUE EXPLORING</span>
            <h2>Ready to inspect the full runtime?</h2>
          </div>
          <div className="quickstart-cta-actions">
            <a
              href="https://faultplane.vercel.app/signup"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Started Free →
            </a>
            <Link href="/failure-lab">Try Browser Failure Lab →</Link>
            <Link href="/docs">API Reference →</Link>
            <a
              href="https://github.com/devloperdevesh/FaultPlane"
              target="_blank"
              rel="noopener noreferrer"
            >
              Inspect Source →
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}