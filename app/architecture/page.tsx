import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import InnerPageCTA from "@/components/InnerPageCTA";
import CopyCommand from "@/components/CopyCommand";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/architecture" },
};

const layers = [
  {
    number: "01",
    title: "Workload",
    text: "A long-running agent or model-serving workload remains unchanged.",
  },
  {
    number: "02",
    title: "Infrastructure signals",
    text: "Network, kernel, health, and transport signals enter the runtime.",
  },
  {
    number: "03",
    title: "Runtime state",
    text: "FaultPlane records the failed path and live stream state explicitly.",
  },
  {
    number: "04",
    title: "Resilience policy",
    text: "Cluster policy selects failover based on workload and endpoint state.",
  },
  {
    number: "05",
    title: "Enforcement",
    text: "The Go session runtime and proprietary Rust/eBPF engine execute recovery.",
  },
  {
    number: "06",
    title: "Telemetry",
    text: "Metrics, logs, traces, and recovery events remain observable.",
  },
];

export default function Architecture() {
  return (
    <>
      <SiteNav />

      <main className="inner-page editorial-page">
        <section className="inner-hero page-hero-header container max-w-6xl mx-auto px-6 scroll-mt-24">
          <div className="section-label page-hero-eyebrow">HOW IT WORKS</div>
          <h1>
            <span className="editorial-accent editorial-accent-blue">
              Stateful session
            </span>{" "}
            continuity for AI agents.
          </h1>
          <p>
            FaultPlane checkpoints live agent memory at the OS socket layer,
            then resumes the session on a healthy GPU without restarting the
            agent or changing application code.
          </p>
        </section>

        <section className="architecture-system container max-w-6xl mx-auto px-6 scroll-mt-24">
          <div className="system-line" />

          {layers.map((layer, index) => (
            <div className="system-layer" key={layer.number}>
              <div className={`system-number system-${index + 1}`}>
                {layer.number}
              </div>
              <div className="system-content">
                <span>RUNTIME LAYER</span>
                <h2>{layer.title}</h2>
                <p>{layer.text}</p>
              </div>
              {index < layers.length - 1 && (
                <div className="system-connector" aria-hidden="true">↓</div>
              )}
            </div>
          ))}
        </section>

        <section className="architecture-detail container max-w-6xl mx-auto px-6 scroll-mt-24">
          <div>
            <div className="section-label">THE DESIGN PRINCIPLE</div>
            <h2>Keep each recovery step visible.</h2>
          </div>

          <div>
            <p>
              Fault diagnosis is harder when detection, policy, and recovery
              are buried in application code.
            </p>
            <p>
              FaultPlane records each transition so engineers can see what
              failed, which rule ran, and where the stream moved.
            </p>
          </div>
        </section>

        <section className="architecture-tech container max-w-6xl mx-auto px-6 scroll-mt-24">
          <div className="section-label">SYSTEM COMPONENTS</div>

          <div className="tech-grid items-stretch">
            <div className="flex flex-col justify-between h-full p-6 text-left"><strong>Linux / Go</strong><span>Session runtime and checkpoint daemon</span></div>
            <div className="flex flex-col justify-between h-full p-6 text-left"><strong>Rust + eBPF/XDP</strong><span>Kernel packet filtering</span></div>
            <div className="flex flex-col justify-between h-full p-6 text-left"><strong>OpenTelemetry</strong><span>Metrics, traces, and recovery events</span></div>
            <div className="flex flex-col justify-between h-full p-6 text-left"><strong>Stream State</strong><span>Checkpointed byte offsets</span></div>
          </div>
        </section>

        <section className="inner-code-panel">
          <div>
            <span className="docs-eyebrow">LOCAL VERIFICATION</span>
            <h2>Check a route registered by the daemon.</h2>
            <p>
              Confirm the local runtime is responding before testing the
              architecture against your workload.
            </p>
          </div>
          <CopyCommand
            language="shell"
            command="curl http://localhost:8080/health"
          />
        </section>

        <InnerPageCTA
          title="See the failover sequence."
          description="Compare the runtime boundaries with the illustrative browser simulation."
          additionalLink={{ href: "/failure-lab", label: "Open Failure Lab" }}
        />
      </main>

      <Footer />
    </>
  );
}