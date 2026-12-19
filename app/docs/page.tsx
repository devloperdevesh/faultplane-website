import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import CopyCommand from "@/components/CopyCommand";
import InnerPageCTA from "@/components/InnerPageCTA";
import EditorialPageHero from "@/components/EditorialPageHero";

export const metadata: Metadata = {
  title: "Documentation & API Reference",
  description:
    "Quickstart, local Go daemon API routes, architecture, and engineering resources for FaultPlane.",
  alternates: { canonical: "/docs" },
  openGraph: {
    type: "website",
    url: "/docs",
    siteName: "FaultPlane",
    title: "FaultPlane Documentation & API Reference",
    description:
      "Quickstart, local Go daemon API routes, architecture, and engineering resources for FaultPlane.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "FaultPlane — Keep AI Agents Running Through Server Failures.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FaultPlane Documentation & API Reference",
    description:
      "Quickstart, local Go daemon API routes, architecture, and engineering resources for FaultPlane.",
    images: ["/opengraph-image"],
  },
};

const coreRoutes: [string, string][] = [
  ["/health", "Daemon health response"],
  ["/api/hardware/status", "Detected hardware profile"],
  ["/api/metrics", "Runtime metrics"],
  ["/api/memory/matrix", "Memory matrix"],
  ["/api/memory/matrix/stream", "Memory matrix event stream"],
  ["/api/smart/anomaly", "Smart anomaly handler"],
  ["/api/v1/metrics/prometheus", "Prometheus metrics"],
  ["/api/finops", "FinOps handler"],
  ["/api/workers", "Worker collection and worker routes"],
  ["/api/telemetry", "Telemetry handler"],
  ["/api/logs", "Runtime logs"],
  ["/api/network/events", "Network events"],
];

const conditionalRoutes: [string, string][] = [
  ["/api/ebpf/status", "eBPF status (when kernel monitor is configured)"],
  ["/api/ebpf/events", "eBPF events (when kernel monitor is configured)"],
  ["/api/ebpf/hooks", "eBPF hooks (when kernel monitor is configured)"],
  ["/api/topology", "Topology (when topology controller is configured)"],
];

const authenticatedRoutes: [string, string][] = [
  ["/api/workflows", "Workflow operations"],
  ["/api/checkpoint", "Checkpoint operations"],
  ["/api/recover", "Recovery operations"],
];

function RouteTable({
  rows,
}: {
  rows: readonly (readonly [string, string])[];
}) {
  return (
    <div className="docs-api-table-wrap w-full max-w-full overflow-x-auto -mx-1 px-1">
      <table className="docs-api-table">
        <thead>
          <tr>
            <th scope="col">Registered path</th>
            <th scope="col">Handler</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([path, description]) => (
            <tr key={path}>
              <td>
                <code
                  className={
                    path === "/health"
                      ? "docs-api-path-pill rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[#1A73E8]"
                      : undefined
                  }
                >
                  {path}
                </code>
              </td>
              <td>{description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function DocsPage() {
  return (
    <>
      <SiteNav />
      <main className="w-full max-w-[100vw] overflow-x-clip docs-page docs-reference-page editorial-page">
        <EditorialPageHero
          eyebrow="FAULTPLANE / DOCUMENTATION"
          title={
            <>
              Documentation &amp;{" "}
              <span className="editorial-accent editorial-accent-red">
                API Reference
              </span>
            </>
          }
          description="Start the Go daemon, inspect its registered HTTP routes, and use the architecture and engineering guides to validate a deployment."
          visual="network"
          primaryAction={{ href: "/quickstart", label: "Open the quickstart" }}
          secondaryAction={{ href: "/architecture", label: "Review architecture" }}
        />

        <section className="docs-section">
          <div className="docs-section-heading">
            <span className="docs-eyebrow">LOCAL DEVELOPMENT</span>
            <h2>Start the daemon</h2>
            <p>
              The public Go configuration defaults to host{" "}
              <code>0.0.0.0</code>{" "}
              and port <code>8080</code>. Set <code>FAULTPLANE_HOST</code> or{" "}
              <code>FAULTPLANE_PORT</code> to override those defaults.
            </p>
          </div>
          <CopyCommand
            language="shell"
            command="git clone https://github.com/FaultPlane/FaultPlane.git && cd FaultPlane && go build ./... && go run ./cmd/daemon"
          />
        </section>

        <section className="docs-section">
          <div className="docs-section-heading">
            <span className="docs-eyebrow">HTTP ROUTES</span>
            <h2>Registered API paths</h2>
            <p>
              These paths are registered by the public Go gateway router.
              Routes that depend on optional controllers appear only when
              those components are configured.
            </p>
          </div>
          <CopyCommand
            language="shell"
            command="curl http://localhost:8080/health"
          />
          <RouteTable rows={coreRoutes} />
          <h3 className="docs-api-subheading">Conditionally registered paths</h3>
          <RouteTable rows={conditionalRoutes} />
          <h3 className="docs-api-subheading">Supabase-authenticated paths</h3>
          <RouteTable rows={authenticatedRoutes} />
          <p className="docs-api-note">
            The public Go daemon provides local management and telemetry
            routes. OpenAI-compatible SDK traffic uses a gateway configured
            to expose{" "}
            <code className="docs-api-path-pill rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[#1A73E8]">
              /v1/chat/completions
            </code>
            .
          </p>
        </section>

        <section className="docs-section docs-resource-grid items-stretch">
          <Link href="/architecture">
            <span className="docs-eyebrow">DESIGN</span>
            <strong>Architecture</strong>
            <span>Review the runtime boundaries and deployment model.</span>
          </Link>
          <Link href="/failure-lab">
            <span className="docs-eyebrow">SIMULATION</span>
            <strong>Browser Failure Lab</strong>
            <span>Explore the recovery sequence.</span>
          </Link>
          <Link href="/guides">
            <span className="docs-eyebrow">ENGINEERING</span>
            <strong>Guides</strong>
            <span>Read practical notes on recovery and policy design.</span>
          </Link>
          <Link href="/security">
            <span className="docs-eyebrow">TRUST</span>
            <strong>Security</strong>
            <span>Review security and data-handling information.</span>
          </Link>
        </section>
        <InnerPageCTA
          title="Build with a runtime you can inspect."
          description="Start with the local daemon, then validate each route and recovery boundary in your environment."
        />
      </main>
      <Footer />
    </>
  );
}
