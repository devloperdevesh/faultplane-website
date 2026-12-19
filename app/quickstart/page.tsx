import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import CopyCommand from "@/components/CopyCommand";
import EndpointTabs from "@/components/EndpointTabs";
import EditorialPageHero from "@/components/EditorialPageHero";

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

      <main className="w-full max-w-[100vw] overflow-x-clip docs-page editorial-page">
        <EditorialPageHero
          eyebrow="FAULTPLANE DOCS / QUICKSTART"
          title={
            <>
              Build, run, and inspect{" "}
              <span className="editorial-accent editorial-accent-blue">
                FaultPlane
              </span>
              .
            </>
          }
          description="Start the Go daemon, verify its registered local API routes, and run the checkpoint demonstration."
          visual="quickstart"
          primaryAction={{ href: "#send-first-stream", label: "Run the quickstart" }}
          secondaryAction={{ href: "/docs", label: "API reference" }}
        />

        <section className="docs-section docs-first-stream scroll-mt-24" id="send-first-stream">
          <div className="docs-section-heading">
            <span className="docs-eyebrow">THREE STEPS / LOCAL DEVELOPMENT</span>
            <h2>Run the local runtime</h2>
            <p>
              Start with the daemon&apos;s registered management and telemetry
              routes, including health and metrics. The API reference lists
              the paths available in this release.
            </p>
          </div>

          <div className="docs-step-grid items-stretch">
            <article className="docs-step-card quickstart-step-card docs-step-card-blue h-full p-6 sm:p-7 rounded-2xl bg-white border border-zinc-200 flex flex-col gap-4">
              <div className="docs-step-top">
                <span className="docs-step-number">01</span>
                <span className="docs-step-tag">RUNTIME</span>
              </div>
              <h3>Clone &amp; start the Go runtime</h3>
              <p>
                Clone the repository, compile the Go binary, and start the
                local FaultPlane runtime on port 8080.
              </p>
              <CopyCommand
                language="shell"
                command="git clone https://github.com/FaultPlane/FaultPlane.git && cd FaultPlane && go build ./... && go run ./cmd/daemon"
              />
            </article>

            <article className="docs-step-card quickstart-step-card docs-step-card-yellow h-full p-6 sm:p-7 rounded-2xl bg-white border border-zinc-200 flex flex-col gap-4">
              <div className="docs-step-top">
                <span className="docs-step-number">02</span>
                <span className="docs-step-tag">ENDPOINT</span>
              </div>
              <h3>Check the local HTTP API</h3>
              <p>
                Verify live daemon health, worker status, and runtime metrics
                using Python, TypeScript, Go, or cURL. OpenAI-compatible SSE
                requests use the local proxy endpoint below.
              </p>
              <EndpointTabs />
              <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-4">
                <span className="block text-xs font-semibold uppercase tracking-wide text-blue-800">
                  OpenAI-compatible SSE proxy endpoint
                </span>
                <code className="mt-2 block break-all text-sm text-zinc-900">
                  http://localhost:9090/v1/chat/completions
                </code>
              </div>
            </article>

            <article className="docs-step-card quickstart-step-card docs-step-card-green h-full p-6 sm:p-7 rounded-2xl bg-white border border-zinc-200 flex flex-col gap-4">
              <div className="docs-step-top">
                <span className="docs-step-number">03</span>
                <span className="docs-step-tag">RECOVERY</span>
              </div>
              <h3>Run the workflow recovery demo</h3>
              <p>
                Execute the local Go fault simulator to watch FaultPlane
                checkpoint state and resume execution after a simulated
                worker stop.
              </p>
              <CopyCommand
                language="shell"
                command="go run ./data-plane/agent_sim"
              />
              <div className="docs-simulator-output">
                <span>OUTPUT FROM THE GO SIMULATOR</span>
                <CopyCommand
                  language="Simulation output"
                  command={`== FaultPlane Recovery Demo ==
[Agent] executed step 1
[Agent] executed step 2
[Checkpoint] saved at step 2
[Agent] executed step 3
[Crash] agent execution stopped
[Recovery] restored checkpoint step 2
[Agent] executed step 3
=== Workflow Completed ===`}
                />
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

          <div className="docs-deploy-grid items-stretch">
            <article className="docs-deploy-card h-full">
              <span className="docs-deploy-index">01 / HOST</span>
              <h3>Linux Bare-Metal</h3>
              <p>
                Run the runtime on a supported Linux host and keep the agent
                and model connection close to the transport layer.
              </p>
              <span className="docs-deploy-note">Linux daemon · configured host and port</span>
            </article>

            <article className="docs-deploy-card h-full">
              <span className="docs-deploy-index">02 / CONTAINERS</span>
              <h3>Docker Compose</h3>
              <p>
                Place FaultPlane and your agent on the same Compose network,
                then set the agent endpoint to the runtime service.
              </p>
              <span className="docs-deploy-note">Use a cluster-internal listener</span>
            </article>

            <article className="docs-deploy-card h-full">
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
              href="https://app.faultplane.io/signup"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Started Free →
            </a>
            <Link href="/failure-lab">Try Browser Failure Lab →</Link>
            <Link href="/docs">API Reference →</Link>
            <a
              href="https://github.com/FaultPlane/FaultPlane"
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