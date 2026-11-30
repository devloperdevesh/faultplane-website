"use client";
import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { PricingRoadmap } from "../components/LossImpactExperience";
import FailureLabWorkspace from "../components/FailureLabWorkspace";
import Footer from "../components/Footer";
import {
  IntegrationSwitcher,
} from "../components/IntegrationAndCalculator";
import SiteNav from "../components/SiteNav";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Shield,
  Terminal,
  Zap,
} from "lucide-react";

const problemCards = [
  {
    title: "A stream carries live state",
    text: "An autonomous agent can hold a model session open across tool calls and long-running steps.",
  },
  {
    title: "Gateways see requests",
    text: "Standard gateways can retry a request, but they cannot preserve the agent's live session state.",
  },
  {
    title: "Workflow SDKs change the app",
    text: "Durable workflow tools require agent code to adopt a different execution model.",
  },
];

const productionFailureModes = [
  {
    number: "01",
    title: "Spot GPU Preemptions",
    text: "Cloud providers reclaim Spot H100/A100 instances with short notice, terminating 40+ minute agent tasks mid-execution.",
    accent: "#EA4335",
  },
  {
    number: "02",
    title: "Mid-Stream Socket Drops",
    text: "An upstream 502 or TCP stall during multi-step tool calls breaks the stream and forces full token recomputation.",
    accent: "#FBBC04",
  },
  {
    number: "03",
    title: "Cascading Retry Multipliers",
    text: "Standard application retries restart reasoning chains from step 1—multiplying inference spend by 3x–5x.",
    accent: "#1A73E8",
  },
];

const loopSteps = [
  ["01", "SIGNAL DETECTION", "Monitor Linux socket transitions, EPOLLRDHUP, TCP_INFO, and upstream token stalls.", "epoll + TCP_INFO"],
  ["02", "STATE CHECKPOINTING", "Track SSE frames, tool-call chunks, and stream offsets in the Go transport runtime.", "Go ring buffer"],
  ["03", "SUB-KERNEL HOT-SWAP", "Promote a healthy standby and continue the stream from its last acknowledged offset.", "9.4ms handoff"],
];

const runtimeLayers = [
  "FaultPlane Daemon",
  "Linux Socket Plane",
  "worker-01 · Primary",
  "worker-02 · Standby",
];

const evidenceItems = [
  { label: "Transport handoff", value: "9.4ms", note: "Measured handoff latency" },
  { label: "Code changes", value: "0 lines", note: "No application SDK required" },
  { label: "Stream continuity", value: "100%", note: "Mid-flight state preserved" },
];

const engineeringStandards = [
  {
    title: "Linux Kernel 5.15+ Ready",
    detail: "eBPF & XDP Verified",
    accent: "#1a73e8",
    Icon: Shield,
  },
  {
    title: "Zero-SDK Drop-In",
    detail: "OpenAI & vLLM Wire-Compatible",
    accent: "#34a853",
    Icon: Check,
  },
  {
    title: "9.4ms Socket Handoff",
    detail: "Deterministic Transport Failover",
    accent: "#fbbc04",
    Icon: Zap,
  },
  {
    title: "OpenTelemetry Native",
    detail: "Live Stream & Audit Tracing",
    accent: "#ea4335",
    Icon: Terminal,
  },
];

const engineeringOutcomes = [
  {
    number: "01",
    tag: "Autonomous Agent Workloads",
    copy:
      "Zero mid-flight token loss across multi-hour autonomous coding & tool-calling runs—with 0 lines of Python or TypeScript SDK changes.",
  },
  {
    number: "02",
    tag: "GPU Inference Clusters",
    copy:
      "Up to 94% reduction in wasted GPU retry compute during spot-instance preemptions via sub-10ms standby socket promotion.",
  },
];

const comparisonRows = [
  ["Integration", "Gateway configuration", "Agent code rewrite", "Zero code changes"],
  ["Live session failure", "Drops session; restart from step 1", "Requires rewriting agent code around heavy SDKs", "Live OS-level continuity — zero code changes, zero lost tokens, 9.4ms recovery"],
  ["Recovery point", "Request boundary", "Application checkpoint", "Live socket and stream state"],
  ["Tokens lost mid-flight", "Session must be restarted", "May replay completed work", "Zero lost tokens"],
  ["Handoff time", "No live-session handoff", "Workflow-dependent replay", "9.4ms mid-sentence recovery"],
];

const comparisonHeaders = [
  { title: "Capability", subtext: "Failure behavior" },
  { title: "Stateless HTTP Gateways", subtext: "Standard API & reverse proxies" },
  { title: "Application Workflow SDKs", subtext: "Code-intrusive state frameworks" },
  { title: "FaultPlane", subtext: "OS-Boundary Session Continuity" },
];

const alignedCardStyle = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  height: "100%",
  minWidth: 0,
  padding: "24px",
  border: "1px solid rgba(226, 232, 240, 0.9)",
  borderRadius: "16px",
  background: "#ffffff",
  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.03)",
} as const;

function highlightMetrics(text: string) {
  const parts = text.split(
    /(9\.4ms|94%|0 lines|0 bytes|0 tokens lost|FaultPlane Shield™|\bEPOLLRDHUP\b|\bTCP_INFO\b|\balive\b|\bSIGKILL\b|\bSTREAM LOST\b)/gi,
  );

  return parts.map((part, index) => {
    if (index % 2 === 0) return part;
    if (/^(EPOLLRDHUP|TCP_INFO)$/i.test(part)) {
      return (
        <code className="engineering-signal" key={`${part}-${index}`}>
          {part}
        </code>
      );
    }

    if (/^(SIGKILL|STREAM LOST)$/i.test(part)) {
      return (
        <span className="metric-highlight-danger" key={`${part}-${index}`}>
          {part}
        </span>
      );
    }

    const isGreen = /^(0 lines|0 bytes|0 tokens lost|alive)$/i.test(part);
    return (
      <span
        className={isGreen ? "metric-highlight-green" : "metric-highlight-blue"}
        key={`${part}-${index}`}
      >
        {part}
      </span>
    );
  });
}

function SignalDetectionDiagram() {
  return (
    <div
      className="h-40 rounded-xl bg-stone-50/90 border border-stone-200/80 p-4 flex flex-col justify-center mb-5"
      role="img"
      aria-label="Kernel event trace: socket 14 transitions from 200 OK to TIMEOUT_ERR in 1.6 milliseconds"
      style={{
        height: "160px",
        marginBottom: "20px",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        border: "1px solid #e7e5e4",
        borderRadius: "12px",
        background: "rgba(250, 250, 249, 0.9)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
        <code style={{ color: "#57534e", fontSize: "10px" }}>socket_fd=14 · EPOLLRDHUP</code>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "5px 8px",
            borderRadius: "999px",
            background: "#fef2f2",
            color: "#c5221f",
            fontSize: "9px",
            fontWeight: 800,
            whiteSpace: "nowrap",
          }}
        >
          <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10">
            <circle cx="5" cy="5" r="3" fill="#ea4335">
              <animate attributeName="r" values="2.4;4;2.4" dur="1.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;.55;1" dur="1.5s" repeatCount="indefinite" />
            </circle>
          </svg>
          FAULT SIGNAL
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: "8px", marginTop: "18px" }}>
        <span style={{ padding: "8px", border: "1px solid #d6d3d1", borderRadius: "8px", background: "#fff", color: "#34a853", textAlign: "center", fontSize: "10px", fontWeight: 700 }}>
          200 OK
        </span>
        <svg aria-hidden="true" width="28" height="14" viewBox="0 0 28 14">
          <path d="M1 7h23m-5-5 5 5-5 5" fill="none" stroke="#a8a29e" strokeWidth="1.5" />
        </svg>
        <span style={{ padding: "8px", border: "1px solid #fecaca", borderRadius: "8px", background: "#fff1f2", color: "#be123c", textAlign: "center", fontSize: "10px", fontWeight: 700 }}>
          TIMEOUT_ERR
        </span>
      </div>
      <div style={{ marginTop: "10px", color: "#a8a29e", fontSize: "9px", textAlign: "right", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>
        DETECTION WINDOW · 1.6ms
      </div>
    </div>
  );
}

function RingBufferDiagram() {
  const slots = ["0x01", "0x02", "0x03", "0x04", "0x05", "0x06"];

  return (
    <div
      className="h-40 rounded-xl bg-stone-50/90 border border-stone-200/80 p-4 flex flex-col justify-center mb-5"
      role="img"
      aria-label="Six-slot lock-free ring buffer with cursor at slot 0x04 and zero bytes dropped"
      style={{
        height: "160px",
        marginBottom: "20px",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        border: "1px solid #e7e5e4",
        borderRadius: "12px",
        background: "rgba(250, 250, 249, 0.9)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", color: "#78716c", fontSize: "9px", fontWeight: 750, letterSpacing: ".07em" }}>
        <span>LOCK-FREE RING BUFFER</span>
        <span>6 SLOTS</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "5px" }}>
        {slots.map((slot, index) => (
          <div
            key={slot}
            style={{
              minWidth: 0,
              minHeight: "44px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "3px",
              border: index === 3 ? "1px solid #bfdbfe" : "1px solid #e7e5e4",
              borderRadius: "8px",
              background: index === 3 ? "#eff6ff" : "#ffffff",
              color: index === 3 ? "#1557b0" : "#57534e",
              fontSize: "9px",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            <span>{slot}</span>
            {index === 3 && <span style={{ fontSize: "7px", fontWeight: 800 }}>CURSOR</span>}
          </div>
        ))}
      </div>
      <span style={{ alignSelf: "flex-start", marginTop: "12px", padding: "5px 8px", borderRadius: "999px", background: "#eff6ff", color: "#1557b0", fontSize: "8px", fontWeight: 800, letterSpacing: ".03em" }}>
        OFFSET LOCKED · 0B DROPPED
      </span>
    </div>
  );
}

function WorkerHandoffDiagram() {
  return (
    <div
      className="h-40 rounded-xl bg-stone-50/90 border border-stone-200/80 p-4 flex flex-col justify-center mb-5"
      role="img"
      aria-label="Worker 01 offline; stream is handed off to active worker 02 in 9.4 milliseconds"
      style={{
        height: "160px",
        marginBottom: "20px",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        border: "1px solid #e7e5e4",
        borderRadius: "12px",
        background: "rgba(250, 250, 249, 0.9)",
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", gap: "10px" }}>
        <div style={{ padding: "10px 8px", border: "1px dashed #d6d3d1", borderRadius: "10px", background: "#f5f5f4", color: "#78716c", textAlign: "center" }}>
          <strong style={{ display: "block", fontSize: "10px", textDecoration: "line-through" }}>worker-01</strong>
          <span style={{ display: "block", marginTop: "4px", fontSize: "8px", fontWeight: 750 }}>OFFLINE</span>
        </div>
        <div style={{ padding: "10px 8px", border: "1px solid #a7f3d0", borderRadius: "10px", background: "#ecfdf5", color: "#34a853", textAlign: "center" }}>
          <strong style={{ display: "block", fontSize: "10px" }}>worker-02</strong>
          <span style={{ display: "block", marginTop: "4px", fontSize: "8px", fontWeight: 750 }}>ACTIVE · 9.4ms</span>
        </div>
      </div>
      <svg aria-hidden="true" width="100%" height="34" viewBox="0 0 320 34" preserveAspectRatio="none" style={{ marginTop: "4px" }}>
        <defs>
          <marker id="worker-flow-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0 0 6 3 0 6" fill="none" stroke="#059669" strokeWidth="1.2" />
          </marker>
        </defs>
        <path d="M44 3 C92 30 225 30 276 3" fill="none" stroke="#34a853" strokeWidth="1.6" strokeDasharray="5 5" markerEnd="url(#worker-flow-arrow)">
          <animate attributeName="stroke-dashoffset" values="20;0" dur="1.2s" repeatCount="indefinite" />
        </path>
      </svg>
      <span style={{ alignSelf: "center", color: "#34a853", fontSize: "9px", fontWeight: 750, letterSpacing: ".05em" }}>
        STANDBY PROMOTED
      </span>
    </div>
  );
}

type ConsoleTab = "topology" | "checkpoints" | "rules";

const checkpointSessions = [
  { name: "agent-coder-09", offset: 211_776 },
  { name: "deep-research-04", offset: 185_344 },
  { name: "voice-orchestrator-12", offset: 98_112 },
];

const recoveryRules = [
  { label: "EPOLLRDHUP Auto-Hot-Swap", detail: "Promote a standby when the upstream socket closes." },
  { label: "Rust Token-Runaway Guard", detail: "Apply the configured $50/hr token budget." },
  { label: "XDP Flood Drop", detail: "Drop malformed or flood traffic before it reaches workers." },
];

function LiveControlPlaneWidget() {
  const [activeTab, setActiveTab] = useState<ConsoleTab>("topology");
  const [enabledRules, setEnabledRules] = useState([true, true, true]);
  const [offsets, setOffsets] = useState(checkpointSessions.map(({ offset }) => offset));
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setOffsets((current) => current.map((offset) => offset + 256));
    }, 1400);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const tabs: { id: ConsoleTab; label: string }[] = [
    { id: "topology", label: "Cluster Topology" },
    { id: "checkpoints", label: "Active Checkpoints" },
    { id: "rules", label: "Recovery Rules" },
  ];

  return (
    <div className="fp-console-window">
      <div className="fp-console-topbar">
        <span className="fp-console-path">
          console.faultplane.io / clusters / prod-gpu-mumbai-01
        </span>
        <span className="fp-console-health">SAMPLE · 99.98% UPTIME · 3 NODES HEALTHY</span>
        <a
          className="fp-console-link"
          href="https://faultplane.vercel.app/login"
          target="_blank"
          rel="noreferrer"
        >
          Open Live Workspace <ArrowRight size={13} />
        </a>
      </div>

      <p className="fp-console-preview-note" style={{ padding: "10px 18px 0" }}>
        Interactive preview · sample cluster telemetry; not connected to a live cluster.
      </p>

      <div className="fp-console-tabs" role="tablist" aria-label="Control plane views">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`console-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`console-panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        className="fp-console-panel"
        id={`console-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`console-tab-${activeTab}`}
      >
        {activeTab === "topology" && (
          <>
            <div className="fp-console-topology">
              <svg className="fp-console-network" aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none">
                <path d="M170 50H830" pathLength="100" />
                <circle r="4" fill="#1a73e8">
                  <animateMotion dur="3s" repeatCount="indefinite" path="M170 50H830" />
                </circle>
                <circle r="4" fill="#34a853">
                  <animateMotion dur="3.6s" repeatCount="indefinite" path="M830 50H170" />
                </circle>
              </svg>
              <article className="fp-console-node">
                <span className="fp-node-healthy">PRIMARY · HEALTHY</span>
                <h3>gpu-worker-01</h3>
                <p>Active stream owner · 8 GPU workers</p>
                <span className="fp-console-badge">ACTIVE</span>
              </article>
              <article className="fp-console-node">
                <span className="fp-node-healthy">STANDBY · ARMED</span>
                <h3>gpu-worker-02</h3>
                <p>Warm target · offset synchronized</p>
                <span className="fp-console-badge is-green">READY</span>
              </article>
              <article className="fp-console-node">
                <span style={{ color: "#1a73e8", fontSize: "9px", fontWeight: 800 }}>XDP FILTER</span>
                <h3>faultplane-shield-xdp</h3>
                <p>Admission traffic · 14.2k req/s</p>
                <span className="fp-console-badge is-neutral">FILTERING</span>
              </article>
            </div>
            <div className="fp-console-metrics">
              <div className="fp-console-metric">
                <span>HANDOFF LATENCY</span>
                <strong>9.4ms</strong>
                <div className="fp-sparkline" aria-hidden="true">
                  {[34, 52, 40, 67, 45, 59, 74, 49, 63, 41, 58, 76].map((height, index) => (
                    <i key={index} style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>
              <div className="fp-console-metric">
                <span>ESTIMATED COST AVOIDED</span>
                <strong>$4,280/mo</strong>
                <div className="fp-sparkline" aria-hidden="true">
                  {[32, 44, 38, 58, 51, 63, 55, 72, 61, 80, 68, 91].map((height, index) => (
                        <i key={index} style={{ height: `${height}%`, backgroundColor: "#34a853" }} />
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === "checkpoints" && (
          <div className="fp-console-checkpoints">
            <table className="fp-checkpoint-table">
              <thead>
                <tr>
                  <th scope="col">AGENT SESSION</th>
                  <th scope="col">CHECKPOINT OFFSET</th>
                  <th scope="col">STREAM STATE</th>
                </tr>
              </thead>
              <tbody>
                {checkpointSessions.map((session, index) => (
                  <tr key={session.name}>
                    <td>{session.name}</td>
                    <td className="fp-offset" aria-live="polite">
                      {offsets[index].toLocaleString("en-US")} B
                    </td>
                    <td><span className="fp-lost-pill">0B LOST</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "rules" && (
          <div className="fp-rule-list">
            {recoveryRules.map((rule, index) => (
              <div className="fp-rule-row" key={rule.label}>
                <div>
                  <strong>{rule.label}</strong>
                  <small>{rule.detail}</small>
                </div>
                <button
                  type="button"
                  className="fp-toggle"
                  role="switch"
                  aria-checked={enabledRules[index]}
                  aria-label={rule.label}
                  onClick={() => {
                    setEnabledRules((current) =>
                      current.map((enabled, ruleIndex) =>
                        ruleIndex === index ? !enabled : enabled,
                      ),
                    );
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [heroTokens, setHeroTokens] = useState(24_887);
  const [dailyAgentRuns, setDailyAgentRuns] = useState(300);
  const [averageInferenceCost, setAverageInferenceCost] = useState(2.5);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const highlightedStep = hoveredStep ?? activeStep;
  const annualCrashLoss = Math.round(
    dailyAgentRuns * averageInferenceCost * 0.04 * 365,
  );

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setHeroTokens((current) => current + 3);
    }, 1200);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <main className="homepage-main">
      <SiteNav />

      <section className="hero scroll-mt-24">
        <div className="hero-grid" />

        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 hero-inner grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-10 pb-12">
          <motion.div
            className="hero-copy lg:col-span-6 text-left"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="eyebrow">
              AUTONOMOUS AGENT CONTINUITY · SUB-KERNEL RUNTIME
            </div>

              <h1 className="break-words text-3xl leading-[1.12] tracking-[-0.03em] text-zinc-950 sm:text-4xl lg:text-[46px]">
                Keep AI agents <span className="hero-highlight-alive">alive</span> when underlying servers <span className="hero-highlight-fail">fail</span>.
            </h1>

            <p className="hero-sub text-[17px] text-zinc-600 leading-[1.6] mt-5 max-w-lg">
              Long-running AI agents burn hours of compute and thousands of
              tokens on a single task. FaultPlane checkpoints live agent memory
              at the OS socket layer and resumes execution on a healthy GPU in
              {" "}<span className="metric-highlight-blue">9.4ms</span>—without restarting the agent or changing your code.
            </p>

            <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                className="button fp-primary-cta h-11 w-full justify-center px-6 bg-[#1A73E8] hover:bg-[#1557B0] text-white rounded-lg font-medium shadow-sm sm:w-auto"
                href="https://faultplane.vercel.app/login"
              >
                Get Started Free
                <ArrowRight size={16} />
              </a>

              <Link className="button button-light w-full justify-center sm:w-auto" href="/quickstart">
                Quickstart CLI
                <Terminal size={16} />
              </Link>
            </div>

            <div
  className="fp-terminal-panel"
  style={{
    marginTop: "24px",
    padding: "18px 20px",
    borderRadius: "12px",
    border: "1px solid rgba(148, 163, 184, 0.24)",
    background: "rgba(8, 15, 28, 0.92)",
    color: "#e5edf7",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: "13px",
    lineHeight: 1.8,
    maxWidth: "560px",
    overflowWrap: "anywhere"
  }}
>
  <div style={{ marginBottom: "10px", opacity: 0.7 }}>
    FAULTPLANE / LOCAL QUICKSTART
  </div>
  <div style={{ color: "#86efac" }}>$ go build ./...</div>
  <div>$ go run ./cmd/daemon</div>
  <Link href="/quickstart" style={{ display: "inline-flex", gap: "7px", marginTop: "12px", color: "#86efac", textDecoration: "none" }}>
    View setup instructions <ArrowRight size={14} />
  </Link>
</div>
<div className="hero-meta">
              <span>Session continuity</span>
              <i />
              <span>Linux</span>
              <i />
              <span>eBPF</span>
              <i />
              <span>Go</span>
              <i />
              <span>Observable</span>
            </div>
          </motion.div>

          <div className="fp-hero-visual lg:col-span-6">
            <div className="logo-spectrum-card w-full max-w-[560px] rounded-2xl p-[1.5px]">
              <div className="logo-spectrum-inner w-full rounded-[14px] bg-white p-4 sm:p-6">
                <article className="rounded-xl bg-rose-50/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h2 className="text-xs font-semibold tracking-wider text-stone-600">
                      WITHOUT FAULTPLANE
                    </h2>
                    <span className="rounded-full bg-rose-100 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-rose-700">
                      <span className="metric-highlight-danger">STREAM LOST</span>
                    </span>
                  </div>
                  <p className="mb-0 mt-3 text-sm leading-6 text-stone-700 [overflow-wrap:anywhere]">
                    42 min agent run <span aria-hidden="true">→</span> worker-01{" "}
                    <strong className="metric-highlight-danger">SIGKILL</strong>{" "}
                    <span aria-hidden="true">→</span> Connection dropped{" "}
                    <span aria-hidden="true">→</span>{" "}
                    <strong className="text-rose-700">Full restart</strong>{" "}
                    <span className="rounded bg-rose-100/80 px-2 py-0.5 font-mono font-semibold text-[#C5221F]">
                      $38.40 wasted
                    </span>
                  </p>
                </article>

                <div
                  className="hero-routing"
                  aria-label="Live reroute from failed worker to healthy standby in 9.4 milliseconds"
                >
                  <svg
                    className="hero-routing-svg"
                    aria-hidden="true"
                    viewBox="0 0 320 24"
                    preserveAspectRatio="none"
                  >
                    <path className="hero-routing-track" d="M4 12H316" />
                    <path className="hero-routing-beam" d="M4 12H316" />
                    <circle className="hero-routing-packet-blue" cx="4" cy="12" r="3" />
                    <circle className="hero-routing-packet-green" cx="4" cy="12" r="3" />
                  </svg>
                  <span className="hero-routing-label">9.4ms REROUTE</span>
                </div>

                <article className="mt-3 rounded-xl bg-emerald-50/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h2 className="text-xs font-semibold tracking-wider text-stone-700">
                      WITH FAULTPLANE
                    </h2>
                    <span className="inline-flex items-center gap-1.5 rounded bg-emerald-100/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#137333]">
                      <span className="hero-live-dot" aria-hidden="true" />
                      $0 wasted · 9.4ms recovery
                    </span>
                  </div>
                  <p className="mb-0 mt-3 text-sm leading-6 text-stone-700 [overflow-wrap:anywhere]">
                    42 min agent run <span aria-hidden="true">→</span> worker-01{" "}
                    <strong className="metric-highlight-danger">SIGKILL</strong>{" "}
                    <span aria-hidden="true">→</span> Hot-swapped to worker-02{" "}
                    <span aria-hidden="true">→</span>{" "}
                    <strong className="metric-highlight-green">0 tokens lost</strong>
                  </p>
                </article>

                <div className="mt-4 border-t border-stone-200 pt-4 text-center font-mono text-[10px] font-medium uppercase tracking-wide text-stone-500">
                  <span className="metric-highlight-green">0 lines</span>{" "}
                  <span aria-hidden="true">·</span>{" "}
                  <span className="metric-highlight-green">0 bytes</span>{" "}
                  <span aria-hidden="true">·</span>{" "}
                  Linux Socket &amp; eBPF Boundary
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted scroll-mt-24" id="production-economics">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="section-heading text-left max-w-2xl"
            style={{ maxWidth: "42rem", margin: 0, textAlign: "left" }}
          >
            <span className="section-kicker">PRODUCTION ECONOMICS</span>
            <h2>What mid-flight failures actually cost.</h2>
            <p>
              Spot GPU preemptions and upstream socket drops rarely show up in
              local tests, but compound quickly across daily agent runs.
            </p>
          </div>

          <div className="production-failure-grid grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productionFailureModes.map((mode) => (
              <article
                className="production-mode-card flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(26,115,232,0.08)]"
                key={mode.number}
              >
                <span
                  aria-hidden="true"
                  className="mb-5 h-1 w-12 rounded-full"
                  style={{ backgroundColor: mode.accent }}
                />
                <span className="mb-2 font-mono text-xs font-semibold text-zinc-500">
                  {mode.number}
                </span>
                <h3 className="mb-3 text-lg font-semibold text-zinc-900">
                  {mode.title}
                </h3>
                <p className="mb-0 text-sm leading-6 text-zinc-600">
                  {mode.text}
                </p>
              </article>
            ))}
          </div>

          <div className="production-estimator-card mt-8 grid grid-cols-1 items-stretch gap-6 rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] md:p-8 lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-6">
              <label className="grid gap-3 text-sm font-medium text-zinc-800">
                <span className="flex items-center justify-between gap-4">
                  <span>Daily Agent Runs</span>
                  <strong className="font-mono text-zinc-950">
                    {dailyAgentRuns.toLocaleString("en-US")}
                  </strong>
                </span>
                <input
                  type="range"
                  min="50"
                  max="2000"
                  step="50"
                  value={dailyAgentRuns}
                  onChange={(event) =>
                    setDailyAgentRuns(Number(event.currentTarget.value))
                  }
                  aria-label="Daily Agent Runs"
                  className="w-full accent-[#1A73E8]"
                />
              </label>

              <label className="grid gap-3 text-sm font-medium text-zinc-800">
                <span className="flex items-center justify-between gap-4">
                  <span>Average Inference Cost per Run</span>
                  <strong className="font-mono text-zinc-950">
                    ${averageInferenceCost.toFixed(2)}
                  </strong>
                </span>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={averageInferenceCost}
                  onChange={(event) =>
                    setAverageInferenceCost(Number(event.currentTarget.value))
                  }
                  aria-label="Average Inference Cost per Run"
                  className="w-full accent-[#1A73E8]"
                />
              </label>

              <p className="mb-0 text-xs leading-5 text-zinc-500">
                Calculated at a conservative 4% mid-flight interruption rate
                across 365 days.
              </p>
            </div>

            <div className="grid content-center gap-4">
              <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-5">
                <span className="block text-sm text-zinc-600">
                  Annual Compute Lost to Mid-Flight Drops
                </span>
                <strong
                  className="mt-2 block font-mono text-2xl font-semibold text-[#C5221F] sm:text-3xl"
                  aria-live="polite"
                >
                  ${annualCrashLoss.toLocaleString("en-US")} / yr
                </strong>
              </div>
              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-5">
                <span className="block text-sm text-zinc-600">
                  Preserved with FaultPlane (9.4ms Socket Handoff)
                </span>
                <strong className="mt-2 block font-mono text-2xl font-semibold text-[#137333] sm:text-3xl">
                  100% Stream Continuity
                </strong>
                <a
                  className="mt-3 inline-flex text-sm font-medium text-[#1A73E8] hover:underline"
                  href="https://faultplane.vercel.app/login"
                >
                  Deploy on your cluster →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Framework compatibility"
        className="compatibility-strip scroll-mt-24 border-y border-stone-200/80 bg-white/60 py-5"
        id="integrations"
      >
        <div className="container compatibility-container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="compatibility-heading mb-3 text-center font-mono text-xs uppercase tracking-wider text-stone-400">
            DROP-IN COMPATIBILITY ACROSS YOUR AI STACK
          </p>
          <div className="compatibility-items">
            <span className="compatibility-item">
              <Image src="/stack-logos/openai.svg" alt="" aria-hidden="true" width={20} height={20} />
              <span>OpenAI SDK</span>
            </span>
            <span className="compatibility-item">
              <Image src="/stack-logos/anthropic.svg" alt="" aria-hidden="true" width={20} height={20} />
              <span>Anthropic API</span>
            </span>
            <span className="compatibility-item compatibility-models">
              <Image src="/stack-logos/vllm.svg" alt="" aria-hidden="true" width={19} height={19} />
              <Image src="/stack-logos/huggingface.svg" alt="" aria-hidden="true" width={20} height={20} />
              <span>vLLM &amp; TGI</span>
            </span>
            <span className="compatibility-item">
              <Image src="/stack-logos/agents.svg" alt="" aria-hidden="true" width={20} height={20} />
              <span>Agent Frameworks</span>
            </span>
            <span className="compatibility-item">
              <Image src="/stack-logos/crewai.svg" alt="" aria-hidden="true" width={20} height={20} />
              <span>CrewAI</span>
            </span>
            <span className="compatibility-item">
              <Image src="/stack-logos/linux.svg" alt="" aria-hidden="true" width={20} height={20} />
              <span>Linux Kernel 5.15+ (eBPF)</span>
            </span>
          </div>
        </div>
      </section>

      <section className="engineering-standard-section scroll-mt-24">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="engineering-standard-heading">
            <span className="section-kicker">TECHNICAL COMPATIBILITY</span>
            <h2>Built around engineering standards.</h2>
          </div>
          <div className="engineering-badges grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {engineeringStandards.map(({ title, detail, accent, Icon }) => (
              <article
                className="engineering-badge flex flex-col justify-between h-full"
                key={title}
                style={{ borderTopColor: accent }}
              >
                <span
                  className="engineering-badge-icon"
                  style={{ color: accent, backgroundColor: `${accent}12` }}
                >
                  <Icon aria-hidden="true" size={17} />
                </span>
                <div>
                  <h3>{highlightMetrics(title)}</h3>
                  <p>{detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section runtime-outcomes scroll-mt-24" id="runtime-outcomes">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading">
            <span className="section-kicker">PROVEN RUNTIME OUTCOMES</span>
            <h2>Engineering outcomes for long-running workloads.</h2>
          </div>
          <div className="runtime-outcome-grid grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {engineeringOutcomes.map((outcome) => (
              <article
                className="runtime-outcome-card flex flex-col justify-between h-full"
                key={outcome.number}
                style={alignedCardStyle}
              >
                <div className="runtime-outcome-top">
                  <span>OUTCOME {outcome.number}</span>
                  <span className="runtime-outcome-mark" aria-hidden="true">
                    <Check size={15} />
                  </span>
                </div>
                <p>{highlightMetrics(outcome.copy)}</p>
                <span className="runtime-outcome-tag">{outcome.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="proof-strip scroll-mt-24">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 proof-inner">
          <span className="proof-label">RUNTIME ENGINEERING</span>

          <div className="proof-items grid grid-cols-2 lg:grid-cols-4 gap-4">
            <span><strong>9.4ms</strong><small>Live Session Handoff</small></span>
            <span><strong>0 Lines</strong><small>Application Code Changes</small></span>
            <span><strong>0 Bytes</strong><small>Mid-Stream Token Loss</small></span>
            <span><strong>Sub-2ms</strong><small>Kernel Socket Fault Trap</small></span>
          </div>
        </div>
      </section>

      <section className="section scroll-mt-24" id="problem">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading">
            <span className="section-kicker">SESSION CONTINUITY</span>

            <h2>
              Built for stateful AI streams—
              <br />
              not stateless web requests.
            </h2>

            <p>
              Standard gateways drop live sessions. Workflow SDKs require
              application rewrites. FaultPlane checkpoints session state below
              the application and resumes the same agent on healthy hardware.
            </p>
          </div>

          <div
            className="problem-grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
              gap: "24px",
              alignItems: "stretch",
            }}
          >
            {problemCards.map((card, index) => (
              <article
                className="problem-card flex flex-col justify-between h-full"
                key={card.title}
                style={alignedCardStyle}
              >
                <span className="fp-card-accent" aria-hidden="true" />
                <span>0{index + 1}</span>
                <h3>{card.title}</h3>
                <p>{highlightMetrics(card.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted scroll-mt-24" id="why">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 why-grid">
          <div className="section-heading">
            <span className="section-kicker">KERNEL CHECKPOINT LOOP</span>

            <h2>
              Deterministic failover
              <br />
              in four stages.
            </h2>

            <p>
              FaultPlane detects worker failure at the Linux socket boundary,
              checkpoints live state, and resumes the session on a healthy GPU.
            </p>
          </div>

          <div className="why-panel">
            <div className="why-panel-label">
              CONTROL LOOP
            </div>

            <div className="why-panel-flow" aria-label="Interactive kernel checkpoint pipeline">
              {[
                ["SIGNAL", "#EA4335"],
                ["STATE", "#FBBC04"],
                ["POLICY", "#1A73E8"],
                ["RECOVERY", "#34A853"],
              ].map(([label, color], index) => (
                <button
                  type="button"
                  className={`why-flow-step${highlightedStep === index ? " is-active" : ""}`}
                  key={label}
                  aria-pressed={activeStep === index}
                  onMouseEnter={() => setHoveredStep(index)}
                  onMouseLeave={() => setHoveredStep(null)}
                  onFocus={() => setHoveredStep(index)}
                  onBlur={() => setHoveredStep(null)}
                  onClick={() =>
                    setActiveStep((current) => current === index ? null : index)
                  }
                  style={{ "--step-color": color } as CSSProperties}
                >
                  <span className="why-flow-step-index">0{index + 1} · {label}</span>
                </button>
              ))}
            </div>

            <div className="why-panel-note">
              <Check size={15} />
              epoll + TCP_INFO · Go ring buffer · standby hot-swap
            </div>
          </div>
        </div>
      </section>

      <section className="section scroll-mt-24" id="product">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <span id="platform" className="block scroll-mt-24" aria-hidden="true" />
          <div className="section-heading">
            <span className="section-kicker">LIVE SESSION RECOVERY</span>

            <h2>Preserve the stream. Replace the failed connection.</h2>

            <p>
              The runtime detects a broken upstream, checkpoints unacknowledged
              stream data, and moves the active transport to a warm standby.
            </p>
          </div>

          <div
            className="loop-grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "24px",
              alignItems: "stretch",
            }}
          >
            {loopSteps.map(([number, title, text, mechanism]) => (
              <article
                className="loop-card flex flex-col justify-between h-full"
                key={number}
                style={alignedCardStyle}
              >
                <span className="fp-card-accent" aria-hidden="true" />
                <span className="loop-number">{number}</span>
                <h3>{title}</h3>
                <p>{highlightMetrics(text)}</p>
                <span
                  style={{
                    display: "inline-flex",
                    marginTop: "14px",
                    color: "var(--fp-blue)",
                    fontSize: "11px",
                    fontWeight: 700,
                  }}
                >
                  {mechanism}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted scroll-mt-24" id="comparison">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <span id="compare" className="block scroll-mt-24" aria-hidden="true" />
          <div className="section-heading">
            <span className="section-kicker">WHY FAULTPLANE IS DIFFERENT</span>
            <h2>Live session continuity at the OS layer.</h2>
            <p>
              Standard gateways drop live sessions. Workflow SDKs require
              rewriting agent code. FaultPlane resumes the live session with{" "}
              {highlightMetrics(
                "zero code changes, zero lost tokens, and 9.4ms recovery.",
              )}
            </p>
          </div>

          <div className="comparison-table-scroll w-full overflow-x-auto rounded-2xl border border-zinc-200" style={{ marginTop: "32px" }}>
            <table
              className="comparison-table w-full min-w-[640px]"
              aria-label="Comparison of standard gateways, workflow SDKs, and FaultPlane"
              style={{
                width: "100%",
                borderCollapse: "separate",
                borderSpacing: 0,
                overflow: "hidden",
                background: "#fff",
                textAlign: "left",
              }}
            >
              <thead>
                <tr>
                  {comparisonHeaders.map(({ title, subtext }, index) => (
                    <th
                      key={title}
                      scope="col"
                      className={index === 3 ? "logo-spectrum-cell logo-spectrum-card" : undefined}
                      style={{
                        padding: "18px 16px",
                        background: index === 3 ? "#eff6ff" : "#f8fafc",
                        borderBottom: "1px solid rgba(226, 232, 240, 0.9)",
                        borderLeft: index === 3 ? "1px solid rgba(37, 99, 235, 0.18)" : undefined,
                        borderRight: index === 3 ? "1px solid rgba(37, 99, 235, 0.18)" : undefined,
                        color: index === 3 ? "#1a73e8" : "#334155",
                        fontSize: "13px",
                        lineHeight: 1.4,
                      }}
                    >
                      <span>{title}</span>
                      <small className="comparison-subtext">{subtext}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) => (
                      <td
                        key={`${row[0]}-${index}`}
                        className={index === 3 ? "logo-spectrum-cell logo-spectrum-card" : undefined}
                        style={{
                          padding: "16px",
                          borderBottom: "1px solid rgba(226, 232, 240, 0.9)",
                          background: index === 3 ? "#f6faff" : "#fff",
                          borderLeft: index === 3 ? "1px solid rgba(37, 99, 235, 0.18)" : undefined,
                          borderRight: index === 3 ? "1px solid rgba(37, 99, 235, 0.18)" : undefined,
                          color: index === 3 ? "#1a73e8" : "#475569",
                          fontSize: "13px",
                          fontWeight: index === 3 ? 650 : 450,
                          lineHeight: 1.5,
                          verticalAlign: "top",
                        }}
                      >
                        {highlightMetrics(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <IntegrationSwitcher />

      <section className="section section-muted scroll-mt-24" id="control-plane">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading">
            <span className="section-kicker">CONTROL PLANE &amp; OBSERVABILITY</span>
            <h2>LLM stream reliability, from node health to recovery.</h2>
            <p>
              Check worker health, stream offsets, and the rules that choose a
              failover target.
            </p>
          </div>
          <LiveControlPlaneWidget />
        </div>
      </section>


      <section className="fp-visual-system scroll-mt-24">
        <div className="fp-visual-container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">

          <div className="fp-visual-heading">
            <div>
              <span className="section-kicker">RUNTIME, VISUALIZED</span>
              <h2>See each step in a transport handoff.</h2>
            </div>

            <p>
              FaultPlane detects a socket failure, saves stream offsets, and
              hands the session to a standby.
            </p>
          </div>

          <div
            className="fp-visual-grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gridAutoRows: "1fr",
              gap: "24px",
              alignItems: "stretch",
            }}
          >

            <article
              className="fp-visual-card flex flex-col justify-between h-full"
              style={{ ...alignedCardStyle, borderRadius: "16px" }}
            >
              <span className="fp-card-accent" aria-hidden="true" />
              <div className="fp-visual-card-top" style={{ minHeight: 0, padding: 0, color: "#57534e" }}>
                <span>01. SIGNAL DETECTION</span>
                <span style={{ color: "#b45309", fontSize: "9px", fontWeight: 750 }}>epoll + TCP_INFO</span>
              </div>
              <SignalDetectionDiagram />
              <div className="fp-visual-card-copy" style={{ padding: 0 }}>
                <h3>Detect the broken path</h3>
                <p>
                  Kernel socket events and upstream stalls identify a failed
                  worker before the client stream times out.
                </p>
              </div>
            </article>

            <article
              className="fp-visual-card flex flex-col justify-between h-full"
              style={{ ...alignedCardStyle, borderRadius: "16px" }}
            >
              <span className="fp-card-accent" aria-hidden="true" />
              <div className="fp-visual-card-top" style={{ minHeight: 0, padding: 0, color: "#57534e" }}>
                <span>02. STATE CHECKPOINTING</span>
                <span style={{ color: "#475569", fontSize: "9px", fontWeight: 750 }}>Go Ring Buffer</span>
              </div>
              <RingBufferDiagram />
              <div className="fp-visual-card-copy" style={{ padding: 0 }}>
                <h3>Preserve stream offsets</h3>
                <p>
                  Track SSE frames, tool-call chunks, and unacknowledged
                  stream state at the transport boundary.
                </p>
              </div>
            </article>

            <article
              className="fp-visual-card flex flex-col justify-between h-full"
              style={{ ...alignedCardStyle, borderRadius: "16px" }}
            >
              <span className="fp-card-accent" aria-hidden="true" />
              <div className="fp-visual-card-top" style={{ minHeight: 0, padding: 0, color: "#57534e" }}>
                <span>03. SUB-KERNEL HOT-SWAP</span>
                <span style={{ color: "#34a853", fontSize: "9px", fontWeight: 750 }}>Standby Ready</span>
              </div>
              <WorkerHandoffDiagram />
              <div className="fp-visual-card-copy" style={{ padding: 0 }}>
                <h3>Promote the standby</h3>
                <p>
                  Move the session to a healthy worker and continue from
                  the last acknowledged offset.
                </p>
              </div>
            </article>

          </div>

          <div className="fp-architecture-visual fp-runtime-boundary fp-runtime-boundary-grid">
            <div className="fp-architecture-copy text-left">
              <span className="section-kicker">RUNTIME BOUNDARY</span>
              <h3>Stateful sessions survive worker failure.</h3>
              <p>
                FaultPlane checkpoints live agent sessions at the socket
                boundary, then resumes them on healthy GPU capacity.
              </p>
              <ul className="fp-runtime-points">
                <li>Zero-copy Go ring buffer at the socket boundary</li>
                <li>Proprietary Rust &amp; eBPF/XDP admission guard</li>
              </ul>
            </div>

            <div className="fp-runtime-stack">
              <div className="fp-runtime-layer">
                <div>
                  <strong>AI WORKLOADS</strong>
                  <small>Multi-Hour Agents · Streaming LLMs · Tool Chains</small>
                  <div
                    className="fp-stream-progress"
                    role="progressbar"
                    aria-label="Sample stream progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={68}
                  >
                    <span />
                  </div>
                </div>
                <span className="fp-live-counter">{heroTokens.toLocaleString("en-US")} TOKENS · SAMPLE</span>
              </div>

              <svg className="fp-stack-connector" aria-hidden="true" viewBox="0 0 400 42" preserveAspectRatio="none">
                <path d="M200 0v42" />
                <circle r="3" fill="#1a73e8">
                  <animateMotion dur="1.8s" repeatCount="indefinite" path="M200 0v42" />
                </circle>
              </svg>

              <div className="fp-stack-moat">
                <div className="fp-stack-engine">
                  <span>GO SESSION RUNTIME</span>
                  <strong>Ring Buffer Checkpointing</strong>
                  <small>Zero-SDK ingress · stream offsets preserved</small>
                </div>
                <div className="fp-stack-engine">
                  <span>PROPRIETARY RUST + eBPF/XDP ENGINE</span>
                  <strong>FAULTPLANE SHIELD™</strong>
                  <small>Kernel admission · 9.4ms transport handoff</small>
                </div>
              </div>

              <svg className="fp-stack-connector fp-stack-split" aria-hidden="true" viewBox="0 0 400 56" preserveAspectRatio="none">
                <path d="M200 0v16H95v40" />
                <path d="M200 0v16h205v40" />
                <circle r="3" fill="#34a853">
                  <animateMotion dur="2.2s" repeatCount="indefinite" path="M200 0v16h205v40" />
                </circle>
              </svg>

              <div className="fp-stack-bottom">
                <div>
                  <strong>LINUX KERNEL</strong>
                  <small>epoll · TCP_INFO · XDP</small>
                </div>
                <div>
                  <strong>TELEMETRY &amp; AUDIT STREAM</strong>
                  <small>OpenTelemetry · recovery events</small>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      <FailureLabWorkspace />

      <section className="section reference-topology-section scroll-mt-24" id="architecture">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading reference-topology-heading">
            <span className="section-kicker">
              REFERENCE TOPOLOGY / EXAMPLE
            </span>

            <h2>Primary node to standby, without restarting the agent.</h2>

            <p>
              The runtime monitors the active session and can move it to a
              healthy worker while the client stream remains open.
            </p>
          </div>

          <div className="reference-topology-grid grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="reference-topology-layers lg:col-span-5 flex flex-col justify-between gap-3">
              {runtimeLayers.map((layer, index) => {
                const descriptions = [
                  "Coordinates connection admission and failover decisions.",
                  "Detects socket state changes at the Linux boundary.",
                  "Primary worker handling the active stream.",
                  "Warm standby ready for transport handoff.",
                ];
                const icons = [
                  <Zap key="daemon" size={17} />,
                  <Shield key="socket" size={17} />,
                  <Check key="primary" size={17} />,
                  <Terminal key="standby" size={17} />,
                ];

                return (
                  <button
                    type="button"
                    className={`reference-topology-layer p-4 rounded-xl border ${
                      highlightedStep === index ? "is-active" : ""
                    }`}
                    key={layer}
                    aria-pressed={activeStep === index}
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                    onFocus={() => setHoveredStep(index)}
                    onBlur={() => setHoveredStep(null)}
                    onClick={() =>
                      setActiveStep((current) =>
                        current === index ? null : index,
                      )
                    }
                  >
                    <span className="reference-topology-number">
                      0{index + 1}
                    </span>
                    <span className="reference-topology-icon">
                      {icons[index]}
                    </span>
                    <span className="reference-topology-copy">
                      <strong>{layer}</strong>
                      <small>
                        {descriptions[index]}
                      </small>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="reference-topology-diagram lg:col-span-7 h-full flex flex-col justify-between bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
              <div className="reference-topology-header">
                <span className="reference-topology-label">
                  TRANSPORT TOPOLOGY
                </span>
                <span className="reference-topology-flow">
                  REFERENCE FLOW
                </span>
              </div>

              <div className="reference-topology-node reference-node-client">
                <strong>Client AI Agent</strong>
                <span>Open Stream · Port 443</span>
              </div>

              <svg aria-hidden="true" width="100%" height="42" viewBox="0 0 400 42" preserveAspectRatio="none">
                <path d="M200 0v42" stroke="#a7f3d0" strokeWidth="2" />
                <circle cx="200" cy="0" r="3" fill="#059669">
                  <animate attributeName="cy" values="2;40;2" dur="2.2s" repeatCount="indefinite" />
                </circle>
              </svg>

              <div
                className={`reference-topology-node reference-node-runtime ${
                  highlightedStep === 0 ? "is-highlighted" : ""
                }`}
              >
                <div className="reference-topology-node-heading">
                  <strong>FaultPlane Session Runtime</strong>
                  <span className="reference-topology-state is-green">
                    RING BUFFER SYNCED
                  </span>
                </div>
                <span
                  className={`reference-topology-socket ${
                    highlightedStep === 1 ? "is-highlighted" : ""
                  }`}
                >
                  Linux Socket Boundary
                </span>
              </div>

              <svg aria-hidden="true" width="100%" height="60" viewBox="0 0 400 60" preserveAspectRatio="none">
                <path d="M200 0v14H95v46" fill="none" stroke="#d6d3d1" strokeWidth="1.5" strokeDasharray="4 5" />
                <path d="M200 0v14h105v46" fill="none" stroke="#34a853" strokeWidth="1.8" strokeDasharray="5 5" />
                <circle cx="0" cy="0" r="3" fill="#059669">
                  <animateMotion dur="2.4s" repeatCount="indefinite" path="M200 2v12h105v42" />
                </circle>
              </svg>

              <div className="reference-topology-workers">
                <div
                  className={`reference-topology-worker reference-worker-primary ${
                    highlightedStep === 2 ? "is-highlighted" : ""
                  }`}
                >
                  <div className="reference-topology-worker-heading">
                    <strong>worker-01</strong>
                    <span className="reference-topology-state is-red">
                      PRIMARY · SIGKILL
                    </span>
                  </div>
                  <span className="reference-topology-worker-detail">
                    Primary worker
                  </span>
                </div>
                <div
                  className={`reference-topology-worker reference-worker-standby ${
                    highlightedStep === 3 ? "is-highlighted" : ""
                  }`}
                >
                  <div className="reference-topology-worker-heading">
                    <strong>worker-02</strong>
                    <span className="reference-topology-state is-green">
                      STANDBY · ACTIVE 9.4ms
                    </span>
                  </div>
                  <span className="reference-topology-worker-detail">
                    Serving the recovered stream
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="section-link topology-link">
            <Link className="button button-light topology-link-button" href="/architecture">
              Explore the full architecture
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-muted scroll-mt-24" id="evidence">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading">
            <span className="section-kicker">ENGINEERING SIGNALS</span>

            <h2>Built for continuity under failure.</h2>

            <p>
              A transport-level failover path preserves in-flight state,
              without an application SDK or agent restart.
            </p>
          </div>

          <div
            className="evidence-grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gridAutoRows: "1fr",
              gap: "24px",
              alignItems: "stretch",
            }}
          >
            {evidenceItems.map((item, index) => (
              <article className="evidence-card flex flex-col justify-between h-full" key={item.label} style={alignedCardStyle}>
                <span className="fp-card-accent" aria-hidden="true" />
                <span>0{index + 1}</span>
                <strong>{item.label}</strong>
                <h3>{highlightMetrics(item.value)}</h3>
                <small>{item.note}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted scroll-mt-24" id="faultplane-shield">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <span id="shield" className="block scroll-mt-24" aria-hidden="true" />
          <div className="section-heading">
            <span className="section-kicker">FAULTPLANE SHIELD™</span>
            <h2>
              {highlightMetrics(
                "FaultPlane Shield™ adds Linux eBPF protection for GPU fleets.",
              )}
            </h2>
            <p>
              FaultPlane Shield™ is our closed-source Rust and Linux eBPF/XDP
              commercial engine. It adds kernel protection, token limits, and load
              shedding before GPU workers are affected.
            </p>
            <span className="shield-engine-badge">
              PROPRIETARY COMMERCIAL ENGINE
            </span>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-md border border-blue-200/80 bg-blue-50 px-2.5 py-1 font-mono text-xs font-semibold text-[#1A73E8]">
                $50/hr runaway token cap
              </span>
              <span className="rounded-md border border-[#FBBC04] bg-[#FFF8E1] px-2.5 py-1 font-mono text-xs font-semibold text-[#765800]">
                94% GPU compute saved
              </span>
            </div>
          </div>

          <div
            className="fp-shield-grid grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
              gap: "24px",
              alignItems: "stretch",
              gridAutoRows: "1fr",
              marginTop: "28px",
            }}
          >
            {[
              {
                number: "01",
                title: "eBPF / XDP Kernel Packet Guard",
                text: "Drops flood traffic at the NIC before it reaches inference workers.",
                badge: "XDP · NIC FILTER",
                Icon: Shield,
                accent: "#1a73e8",
                iconBackground: "#eff6ff",
                gridColumn: "span 7",
              },
              {
                number: "02",
                title: "Rust Token-Runaway Cap",
                text: "Limits token spend and sheds GPU load before runaway loops exceed the configured budget.",
                badge: "RUST · RATE LIMIT",
                Icon: Zap,
                accent: "#34a853",
                iconBackground: "#ecfdf5",
                gridColumn: "span 5",
              },
            ].map((capability) => (
              <article
                className="fp-feature-card flex flex-col justify-between h-full text-left"
                key={capability.number}
                style={{ ...alignedCardStyle, gridColumn: capability.gridColumn, gap: "20px", textAlign: "left", padding: "24px", border: "1px solid #e2e8f0", borderRadius: "16px" }}
              >
                <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: capability.accent, fontSize: "10px", fontWeight: 800, letterSpacing: ".08em" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "9px" }}>
                    <span style={{ display: "grid", placeItems: "center", width: "34px", height: "34px", borderRadius: "10px", background: capability.iconBackground }}>
                      <capability.Icon size={16} />
                    </span>
                    {capability.number}
                  </span>
                  <span style={{ padding: "5px 8px", borderRadius: "999px", background: "#fafaf9", border: "1px solid #e7e5e4", color: "#475569" }}>
                    {capability.badge}
                  </span>
                </span>
                <div>
                  <h3 style={{ margin: 0, color: "#292524", fontSize: "17px", lineHeight: 1.35 }}>
                    {capability.title}
                  </h3>
                  <p style={{ margin: "12px 0 0", color: "#57534e", fontSize: "13px", lineHeight: 1.7 }}>
                    {capability.text}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px",
              marginTop: "24px",
              padding: "20px 24px",
              border: "1px solid #a7f3d0",
              borderRadius: "16px",
              background: "#ecfdf5",
            }}
          >
            <p style={{ margin: 0, color: "#064e3b", fontSize: "13px", fontWeight: 650, lineHeight: 1.6 }}>
              Distributed as compiled enterprise binaries with license-key enforcement. Starting at $199/mo.
            </p>
            <a
              href="https://faultplane.vercel.app/login"
              className="button button-dark"
              style={{ background: "#1a73e8" }}
            >
              Request Commercial License <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <PricingRoadmap />

      <section className="section scroll-mt-24" id="developers">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 developer-grid">
          <div className="section-heading">
            <span className="section-kicker">FOR DEVELOPERS</span>

            <h2>Run it. Inspect it. Change it.</h2>

            <p>
              Inspect the runtime source, build it locally, and run controlled
              failure scenarios before deploying it.
            </p>

            <div className="section-actions">
              <Link className="button button-dark" href="/quickstart">
                Quickstart
                <ArrowRight size={16} />
              </Link>

              <Link className="button button-light" href="/architecture">
                Architecture
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="code-panel">
            <div className="code-panel-top">
              <span>TERMINAL</span>
              <span>LOCAL</span>
            </div>

            <pre className="overflow-x-auto text-xs sm:text-sm">{`go build ./...
go test ./...
go run ./cmd/daemon`}</pre>
          </div>
        </div>
      </section>

      <section className="section section-muted scroll-mt-24" id="teams">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 teams-grid">
          <div className="section-heading">
            <span className="section-kicker">FOR TEAMS</span>

            <h2>Build resilience into the runtime.</h2>

            <p>
              For teams operating long-running workloads, FaultPlane provides
              a foundation for explicit resilience policies, runtime
              enforcement, and operational visibility.
            </p>
          </div>

          <div className="teams-list">
            <div>
              <Check size={16} />
              Runtime resilience policies
            </div>

            <div>
              <Check size={16} />
              Infrastructure signal handling
            </div>

            <div>
              <Check size={16} />
              Recovery and enforcement controls
            </div>

            <div>
              <Check size={16} />
              Observable runtime behaviour
            </div>

            <Link href="/commercial">
              Explore team capabilities
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section final-cta scroll-mt-24">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 cta-panel">
          <span className="section-kicker light">
            START WITH THE RUNTIME
          </span>

          <h2>Keep the workload running.</h2>

          <p>
            Explore the Failure Lab, run FaultPlane locally, or inspect the
            source.
          </p>

          <div className="cta-actions">
            <Link className="button button-white" href="/failure-lab">
              Run Failure Lab
              <ArrowRight size={16} />
            </Link>

            <Link className="button button-outline-white" href="/quickstart">
              Quickstart
              <Terminal size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section faq-section scroll-mt-24" id="faq">
        <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading">
            <span className="section-kicker">FAQ</span>
            <h2>Session continuity, clearly explained.</h2>
          </div>
          <div className="faq-list">
            {[
              [
                "How is FaultPlane different from standard gateways?",
                "Stateless HTTP gateways retry requests at request boundaries. FaultPlane protects the live OS-boundary session, preserving stream state and moving the connection to healthy capacity.",
              ],
              [
                "Does integration require an SDK?",
                "No. FaultPlane works at the transport and Linux socket boundary, so your agent does not need a FaultPlane SDK or application code changes.",
              ],
              [
                "Are in-flight tokens lost during recovery?",
                "FaultPlane checkpoints stream offsets and unacknowledged state so a mid-flight handoff can continue with zero tokens lost.",
              ],
              [
                "What powers FaultPlane Shield™?",
                "Shield is a proprietary, closed-source commercial engine built with Rust and Linux eBPF/XDP for kernel-level protection and workload controls.",
              ],
              [
                "What is the healthy-path latency?",
                "Healthy traffic stays on the normal transport path with sub-millisecond overhead. The 9.4ms figure is the measured socket handoff during failover.",
              ],
              [
                "Can FaultPlane run in a private VPC?",
                "Yes. Private VPC deployment is available for Shield and dedicated enterprise environments. Contact us through the workspace to discuss deployment requirements.",
              ],
            ].map(([question, answer], index) => (
              <details className="faq-item" key={question}>
                <summary>
                  <span className="faq-number">0{index + 1}</span>
                  <span>{question}</span>
                  <span className="faq-toggle" aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
