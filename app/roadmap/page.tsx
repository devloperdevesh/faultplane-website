import Link from "next/link";
import Footer from "../../components/Footer";
import LandingNav from "../../components/LandingNav";

const roadmapItems = [
  {
    name: "FaultPlane Traffic Mesh",
    status: "Traffic Management · Roadmap",
    title: "Explore traffic shaping for AI workloads.",
    description:
      "A product direction for request management and worker isolation during changing demand. Specific behavior and availability may evolve.",
    href: "/commercial#deployment-options",
    action: "View product information",
    theme: "light",
  },
  {
    name: "FaultPlane Shield™",
    status: "Production Kernel Engine",
    title: "Optional kernel-level controls for supported hosts.",
    description:
      "Shield™ capabilities depend on Linux kernel support, host privileges, and deployment configuration. Review the security boundaries before adoption.",
    href: "/security",
    action: "Review security details",
    theme: "light",
  },
  {
    name: "FaultPlane InferGuard™",
    status: "GPU Workload Recovery · Roadmap",
    title: "Investigate recovery paths for interrupted GPU work.",
    description:
      "A product direction for GPU workloads where the runtime, provider, and host expose the recovery signals required to resume safely.",
    href: "/contact",
    action: "Schedule Architecture Call →",
    theme: "dark",
  },
];

export default function RoadmapPage() {
  return (
    <main className="fp-roadmap-page min-h-screen bg-white text-slate-950">
      <LandingNav />
      <section className="fp-roadmap-hero">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <p>Product roadmap</p>
          <h1>More control for demanding AI workloads.</h1>
          <p>
            Explore the directions beyond the FaultPlane Core Runtime. Roadmap
            items are not delivery commitments; no launch dates are published
            here.
          </p>
        </div>
      </section>

      <section className="fp-roadmap-grid-section">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-5 px-5 sm:px-8 lg:grid-cols-3 lg:px-10">
          {roadmapItems.map((item) => (
            <article
              className={`fp-roadmap-card rounded-3xl ${
                item.theme === "dark" ? "is-dark" : ""
              }`}
              key={item.name}
            >
              <span className="fp-roadmap-status">{item.status}</span>
              <div>
                <p className="fp-roadmap-name">{item.name}</p>
                <h2>{item.title}</h2>
                <p className="fp-roadmap-description">{item.description}</p>
              </div>
              <Link className="fp-home-cta-primary" href={item.href}>
                {item.action} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
        <p className="fp-roadmap-footnote">
          For current runtime behavior and supported configurations, refer to
          the{" "}
          <Link href="/docs">documentation</Link> and{" "}
          <Link href="/quickstart">quickstart</Link>.
        </p>
      </section>
      <Footer />
    </main>
  );
}
