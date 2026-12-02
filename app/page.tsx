"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { PricingRoadmap } from "../components/LossImpactExperience";
import FailureLabWorkspace from "../components/FailureLabWorkspace";
import GuideCards from "../components/GuideCards";
import BenchmarkExplorer from "../components/BenchmarkExplorer";
import PolicyGenerator from "../components/PolicyGenerator";
import QuickstartDock from "../components/QuickstartDock";
import {
  BenefitsGrid,
  BottomConversionBanner,
  EngineeringProof,
} from "../components/EnterpriseSections";
import {
  EngineeringUpdates,
  ProductShowcase,
} from "../components/ProductShowcase";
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
  Network,
  Shield,
  Terminal,
  Zap,
} from "lucide-react";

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
  ["01", "SIGNAL DETECTION", "Monitor Linux socket transitions, EPOLLRDHUP, TCP_INFO, and upstream token stalls.", "EPOLLRDHUP · TCP_INFO", "Detect the broken path"],
  ["02", "STATE CHECKPOINTING", "Track SSE frames, tool-call chunks, and stream offsets in the Go transport runtime.", "LOCK-FREE RING BUFFER", "Preserve stream offsets"],
  ["03", "SUB-KERNEL HOT-SWAP", "Promote a healthy standby and continue from the last acknowledged checkpoint.", "STANDBY HOT-SWAP", "Promote the standby"],
];

const runtimeLayers = [
  "Go Session Runtime",
  "Linux Socket & Transport",
  "FaultPlane Shield™ eBPF/XDP",
];

const comparisonRows = [
  ["Integration", "Gateway configuration", "Application workflow SDK", "Review currently registered API routes"],
  ["Live session failure", "A request retry may restart work", "Workflow-dependent recovery", "OS-level recovery from checkpointed stream state"],
  ["Recovery point", "Request boundary", "Application checkpoint", "Live socket and stream state"],
  ["Tokens lost mid-flight", "A retry may replay generation", "May replay completed work", "Validate resume behavior for your protocol and workload"],
  ["Handoff time", "No live-session handoff", "Workflow-dependent replay", "Measure in your deployment"],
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
    /(0 lines|FaultPlane Shield™|\bEPOLLRDHUP\b|\bTCP_INFO\b|\balive\b|\bSIGKILL\b|\bSTREAM LOST\b)/gi,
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

    const isGreen = /^(0 lines|alive)$/i.test(part);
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
      aria-label="Illustrative event trace: socket 14 transitions from healthy to timed out"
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
        ILLUSTRATIVE SIGNAL TRANSITION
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
      aria-label="Illustrative six-slot ring buffer with the cursor at slot 0x04"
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
        CHECKPOINT OFFSET TRACKED
      </span>
    </div>
  );
}

function WorkerHandoffDiagram() {
  return (
    <div
      className="h-40 rounded-xl bg-stone-50/90 border border-stone-200/80 p-4 flex flex-col justify-center mb-5"
      role="img"
      aria-label="Worker 01 offline; stream is handed off to active worker 02. Measure promotion time in your deployment."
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
          <span style={{ display: "block", marginTop: "4px", fontSize: "8px", fontWeight: 750 }}>ACTIVE · RECOVERED</span>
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
  { label: "Rust Token-Runaway Guard", detail: "Apply the configured spend limit." },
  { label: "XDP Flood Drop", detail: "Drop malformed or flood traffic before it reaches workers." },
];

type StackMarkName =
  | "openai"
  | "anthropic"
  | "inference"
  | "frameworks"
  | "crewai"
  | "linux";

const stackBadges: { kind: StackMarkName; label: string }[] = [
  { kind: "openai", label: "OpenAI SDK" },
  { kind: "anthropic", label: "Anthropic API" },
  { kind: "inference", label: "vLLM & TGI" },
  { kind: "frameworks", label: "LangGraph & LangChain" },
  { kind: "crewai", label: "CrewAI" },
  { kind: "linux", label: "Linux Kernel 5.15+ (eBPF)" },
];

function StackMark({ kind }: { kind: StackMarkName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  if (kind === "openai") {
    return (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <g {...common}>
          <path d="M7 14h5m4 0h5M14 7v5m0 4v5" />
          <circle cx="14" cy="14" r="3.2" />
          <circle cx="6" cy="14" r="2" />
          <circle cx="22" cy="14" r="2" />
          <circle cx="14" cy="6" r="2" />
          <circle cx="14" cy="22" r="2" />
        </g>
      </svg>
    );
  }

  if (kind === "anthropic") {
    return (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <g fill="currentColor">
          <path d="M6 6h16l-2 4H8L6 6Z" />
          <path d="M8 12h12l-2 4h-8l-2-4Z" opacity=".76" />
          <path d="M10 18h8l-2 4h-4l-2-4Z" opacity=".52" />
        </g>
      </svg>
    );
  }

  if (kind === "inference") {
    return (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <g {...common}>
          <path d="m16.2 3.8-10 12h6.3l-.8 8.4 10.1-13h-6.4l.8-7.4Z" />
          <path d="M4 5h4M20 23h4" />
          <rect x="3.5" y="19" width="2.5" height="2.5" rx=".5" />
          <rect x="22" y="5" width="2.5" height="2.5" rx=".5" />
        </g>
      </svg>
    );
  }

  if (kind === "frameworks") {
    return (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <g {...common}>
          <path d="M6 8h7l4 4v7h6" />
          <circle cx="5" cy="8" r="2.2" />
          <circle cx="14" cy="8" r="2.2" />
          <circle cx="17" cy="13" r="2.2" />
          <circle cx="22" cy="19" r="2.2" />
        </g>
      </svg>
    );
  }

  if (kind === "crewai") {
    return (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <g {...common}>
          <ellipse cx="14" cy="14" rx="10" ry="5.5" transform="rotate(-32 14 14)" strokeDasharray="2 2" />
          <circle cx="14" cy="14" r="3" />
          <circle cx="6.3" cy="17.4" r="2.2" />
          <circle cx="20.5" cy="7.5" r="2.2" />
          <circle cx="21.4" cy="18.2" r="2.2" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 28 28" aria-hidden="true">
      <path
        d="M14 3.5 23 7v6.2c0 5.3-3.7 9.1-9 11.3-5.3-2.2-9-6-9-11.3V7l9-3.5Z"
        {...common}
      />
      <g {...common}>
        <path d="M8 11h3m6 0h3M8 17h3m6 0h3" />
        <circle cx="6.5" cy="11" r="1" />
        <circle cx="21.5" cy="11" r="1" />
        <circle cx="6.5" cy="17" r="1" />
        <circle cx="21.5" cy="17" r="1" />
      </g>
    </svg>
  );
}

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
          rel="noopener noreferrer"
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
            <div className="fp-console-topology grid grid-cols-1 lg:grid-cols-12">
              <svg className="fp-console-network" aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none">
                <path d="M170 50H830" pathLength="100" />
                <circle r="4" fill="#1a73e8">
                  <animateMotion dur="3s" repeatCount="indefinite" path="M170 50H830" />
                </circle>
                <circle r="4" fill="#34a853">
                  <animateMotion dur="3.6s" repeatCount="indefinite" path="M830 50H170" />
                </circle>
              </svg>
              <article className="fp-console-node lg:col-span-4">
                <span className="fp-node-healthy">PRIMARY · HEALTHY</span>
                <h3>gpu-worker-01</h3>
                <p>Active stream owner · 8 GPU workers</p>
                <span className="fp-console-badge">ACTIVE</span>
              </article>
              <article className="fp-console-node lg:col-span-4">
                <span className="fp-node-healthy">STANDBY · ARMED</span>
                <h3>gpu-worker-02</h3>
                <p>Warm target · offset synchronized</p>
                <span className="fp-console-badge is-green">READY</span>
              </article>
              <article className="fp-console-node lg:col-span-4">
                <span style={{ color: "#1a73e8", fontSize: "9px", fontWeight: 800 }}>XDP FILTER</span>
                <h3>faultplane-shield-xdp</h3>
                <p>Admission traffic · 14.2k req/s</p>
                <span className="fp-console-badge is-neutral">FILTERING</span>
              </article>
            </div>
            <div className="fp-console-metrics">
              <div className="fp-console-metric">
                <span>HANDOFF STATUS</span>
                <strong>Recovered</strong>
                <div className="fp-sparkline" aria-hidden="true">
                  {[34, 52, 40, 67, 45, 59, 74, 49, 63, 41, 58, 76].map((height, index) => (
                    <i key={index} style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>
              <div className="fp-console-metric">
                <span>WORKLOAD COST MODEL</span>
                <strong>Configure inputs</strong>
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
                    <td><span className="fp-lost-pill">OFFSET TRACKED</span></td>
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
  const [dailyAgentRuns, setDailyAgentRuns] = useState(300);
  const [averageInferenceCost, setAverageInferenceCost] = useState(2.5);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [runtimeStage, setRuntimeStage] = useState(0);
  const [architectureLayer, setArchitectureLayer] = useState(0);
  const [heroFailure, setHeroFailure] = useState(false);
  const highlightedStep = hoveredStep ?? activeStep;
  const annualCrashLoss = Math.round(
    dailyAgentRuns * averageInferenceCost * 0.04 * 365,
  );

  return (
    <main className="homepage-main">
      <SiteNav />

      <section className="hero scroll-mt-24">
        <div className="hero-grid" />

        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 hero-inner grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-10 pb-12">
          <motion.div
            className="hero-copy lg:col-span-6 text-left"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="eyebrow">
              AUTONOMOUS AGENT CONTINUITY · SUB-KERNEL RUNTIME
            </div>

              <h1 className="break-words text-3xl leading-[1.08] tracking-[-0.035em] text-zinc-950 sm:text-4xl lg:text-[46px]">
                Keep AI agents <span className="hero-highlight-alive">alive</span> when underlying servers <span className="hero-highlight-fail">fail</span>.
            </h1>

            <p className="hero-sub text-[17px] text-zinc-600 leading-[1.6] mt-5 max-w-lg">
              FaultPlane focuses on OS-boundary runtime state, worker health,
              and recovery coordination. The published Go daemon currently
              exposes local management and telemetry routes; review the API
              reference before sending model-provider traffic.
            </p>

            <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                className="button fp-primary-cta transition-buttery h-11 w-full justify-center px-6 bg-[#1A73E8] hover:bg-[#1557B0] text-white rounded-lg font-medium shadow-sm sm:w-auto"
                href="https://faultplane.vercel.app/signup"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Started Free
                <ArrowRight size={16} />
              </a>

              <Link className="button button-light w-full justify-center sm:w-auto" href="/quickstart">
                Quickstart CLI
                <Terminal size={16} />
              </Link>
            </div>

            <div className="fp-terminal-panel">
              <div className="fp-terminal-heading">FAULTPLANE / LOCAL QUICKSTART</div>
              <code>$ go build ./...</code>
              <code>$ go run ./cmd/daemon</code>
              <Link href="/quickstart">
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
            <div className="logo-spectrum-card w-full max-w-[620px] rounded-2xl p-[1.5px]">
              <div className="logo-spectrum-inner w-full rounded-[14px] bg-white p-4 sm:p-6">
                <div className="hero-simulation-controls">
                  <div
                    className="hero-simulation-tabs"
                    role="group"
                    aria-label="Choose a hero simulation state"
                  >
                    <button
                      type="button"
                      aria-pressed={!heroFailure}
                      onClick={() => setHeroFailure(false)}
                    >
                      Normal Stream
                    </button>
                    <button
                      type="button"
                      aria-pressed={heroFailure}
                      onClick={() => setHeroFailure(true)}
                    >
                      Trigger Worker-01 SIGKILL
                    </button>
                  </div>
                  <span>Illustrative browser simulation · no live worker action</span>
                </div>
                <article className="rounded-xl bg-rose-50/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h2 className="text-xs font-semibold tracking-wider text-stone-600">
                      WITHOUT FAULTPLANE
                    </h2>
                    <span className="rounded-full bg-rose-100 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-rose-700">
                      <span className="metric-highlight-danger">
                        {heroFailure ? "SIMULATED INTERRUPTION" : "EXAMPLE PATH"}
                      </span>
                    </span>
                  </div>
                  <p className="mb-0 mt-3 text-sm leading-6 text-stone-700 [overflow-wrap:anywhere]">
                    {heroFailure ? "Illustrative run" : "Sample run"}{" "}
                    <span aria-hidden="true">→</span> worker-01{" "}
                    {heroFailure && (
                      <>
                        <strong className="metric-highlight-danger">SIGKILL</strong>{" "}
                        <span aria-hidden="true">→</span> Connection interrupted{" "}
                        <span aria-hidden="true">→</span>{" "}
                      </>
                    )}
                    <strong className="text-rose-700">
                      {heroFailure ? "Restart from task boundary" : "Restart may replay work"}
                    </strong>{" "}
                    <span className="rounded bg-rose-100/80 px-2 py-0.5 font-mono font-semibold text-[#C5221F]">
                      EXAMPLE · $38.40 / RUN
                    </span>
                  </p>
                </article>

                <div
                  className={`hero-routing${heroFailure ? " is-failed-over" : ""}`}
                  aria-label={
                    heroFailure
                      ? "Illustrative packet flow from client through the ring buffer to standby worker 02"
                      : "Illustrative packet flow from client through the ring buffer to primary worker 01"
                  }
                >
                  <svg
                    className="hero-routing-svg"
                    aria-hidden="true"
                    viewBox="0 0 360 128"
                  >
                    <path className="hero-routing-path hero-routing-client-path" d="M78 64H128" />
                    <path className="hero-routing-path hero-routing-primary-path" d="M228 64H250V36H278" />
                    <path className="hero-routing-path hero-routing-standby-path" d="M228 64H250V102H278" />
                    <rect className="hero-routing-node hero-routing-client" x="6" y="46" width="72" height="36" rx="8" />
                    <rect className="hero-routing-node hero-routing-buffer" x="128" y="46" width="100" height="36" rx="8" />
                    <rect className={`hero-routing-node hero-routing-worker-primary${heroFailure ? " is-idle" : " is-active"}`} x="278" y="18" width="76" height="36" rx="8" />
                    <rect className={`hero-routing-node hero-routing-worker-standby${heroFailure ? " is-active" : " is-idle"}`} x="278" y="84" width="76" height="36" rx="8" />
                    <text className="hero-routing-node-label" x="42" y="61" textAnchor="middle">CLIENT</text>
                    <text className="hero-routing-node-label" x="42" y="73" textAnchor="middle">AGENT</text>
                    <text className="hero-routing-node-label" x="178" y="61" textAnchor="middle">RING BUFFER</text>
                    <text className="hero-routing-node-label" x="178" y="73" textAnchor="middle">CHECKPOINT</text>
                    <text className="hero-routing-node-label" x="316" y="34" textAnchor="middle">worker-01</text>
                    <text className="hero-routing-node-label" x="316" y="100" textAnchor="middle">worker-02</text>
                    <circle className="hero-routing-packet hero-routing-packet-primary" r="3">
                      <animateMotion dur="1.8s" repeatCount="indefinite" path="M78 64H128 228 250V36H278" />
                    </circle>
                    <circle className="hero-routing-packet hero-routing-packet-standby" r="3">
                      <animateMotion dur="1.8s" repeatCount="indefinite" path="M78 64H128 228 250V102H278" />
                    </circle>
                  </svg>
                  <span className="hero-routing-label">
                    {heroFailure ? "SIMULATED PACKET HANDOFF · WORKER-02" : "ILLUSTRATIVE PACKET FLOW · WORKER-01"}
                  </span>
                </div>

                <article className="mt-3 rounded-xl bg-emerald-50/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h2 className="text-xs font-semibold tracking-wider text-stone-700">
                      WITH FAULTPLANE
                    </h2>
                    <span className="inline-flex items-center gap-1.5 rounded bg-emerald-100/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#137333]">
                      <span className="hero-live-dot" aria-hidden="true" />
                      {heroFailure ? "SIMULATED · STANDBY SELECTED" : "EXAMPLE · PRIMARY READY"}
                    </span>
                  </div>
                  <p className="mb-0 mt-3 text-sm leading-6 text-stone-700 [overflow-wrap:anywhere]">
                    {heroFailure ? "Simulated worker-01" : "Example agent stream"}{" "}
                    {heroFailure && (
                      <>
                        <strong className="metric-highlight-danger">SIGKILL</strong>{" "}
                        <span aria-hidden="true">→</span>{" "}
                      </>
                    )}
                    {heroFailure ? "Standby worker-02 selected" : "Primary worker-01 active"}{" "}
                    <span aria-hidden="true">→</span>{" "}
                    <strong className="metric-highlight-green">
                      {heroFailure ? "Resume from checkpoint (validate in deployment)" : "Checkpoint path illustrated"}
                    </strong>
                  </p>
                </article>

                <div className="mt-4 border-t border-stone-200 pt-4 text-center font-mono text-[10px] font-medium uppercase tracking-wide text-stone-500">
                  Illustrative session flow{" "}
                  <span aria-hidden="true">·</span>{" "}
                  Verify recovery semantics in your deployment
                </div>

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
        <div className="container compatibility-container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <p className="compatibility-heading mb-3 text-center font-mono text-xs uppercase tracking-wider text-stone-400">
            AI INFRASTRUCTURE ECOSYSTEMS
          </p>
          <div className="compatibility-items grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
            {stackBadges.map(({ kind, label }) => (
              <span className="compatibility-item transition-buttery min-w-0 px-4 py-3.5 flex items-center gap-3" key={kind}>
                <span className={`compatibility-mark compatibility-mark-${kind}`}>
                  <StackMark kind={kind} />
                </span>
                <span className="compatibility-label text-xs font-semibold text-zinc-800 leading-tight">{label}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <ProductShowcase />

      <section className="section section-muted scroll-mt-24" id="production-economics">
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div
            className="section-heading text-left max-w-2xl"
            style={{ maxWidth: "42rem", margin: 0, textAlign: "left" }}
          >
            <span className="section-kicker">PRODUCTION ECONOMICS</span>
            <h2 className="production-economics-heading tracking-[-0.035em]">
              What mid-flight failures actually cost.
            </h2>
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

          <div className="production-estimator-card mt-8 grid grid-cols-1 items-stretch gap-6 rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] md:p-8 lg:grid-cols-12">
            <div className="flex flex-col justify-center gap-6 lg:col-span-6">
              <label className="grid gap-3 text-sm font-medium text-zinc-800">
                <span className="flex items-center justify-between gap-4">
                  <span>Daily Agent Runs</span>
                  <strong className="economics-control-value font-mono tabular-nums text-zinc-950">
                    {dailyAgentRuns.toLocaleString("en-US")}
                  </strong>
                </span>
                <input
                  type="range"
                  min="50"
                  max="5000"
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
                  <strong className="economics-control-value font-mono tabular-nums text-zinc-950">
                    ${averageInferenceCost.toFixed(2)}
                  </strong>
                </span>
                <input
                  type="range"
                  min="0.5"
                  max="20"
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
                across 365 days. This is a planning model, not measured savings.
              </p>
            </div>

            <div className="grid content-center gap-4 lg:col-span-6">
              <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-5">
                <span className="block text-sm text-zinc-600">
                  Estimated Annual Compute at Risk
                </span>
                <strong
                  className="economics-result-value mt-2 block font-mono tabular-nums text-2xl font-semibold text-[#EA4335] sm:text-3xl"
                  aria-live="polite"
                >
                  ${annualCrashLoss.toLocaleString("en-US")} / yr
                </strong>
              </div>
              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-5">
                <span className="block text-sm text-zinc-600">
                  Target recovery state with FaultPlane
                </span>
                <strong className="economics-status-value mt-2 block text-2xl font-semibold text-[#137333] sm:text-3xl">
                  Checkpointed stream state
                </strong>
                <Link
                  className="mt-3 inline-flex text-sm font-medium text-[#1A73E8] hover:underline"
                  href="/quickstart"
                >
                  Review the quickstart →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>













      <section className="section scroll-mt-24" id="product">
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <span id="platform" className="block scroll-mt-24" aria-hidden="true" />
          <div className="section-heading">
            <span className="section-kicker">
              RUNTIME, VISUALIZED · LIVE SESSION RECOVERY
            </span>

            <h2>A three-stage path from socket signal to standby.</h2>

            <p>
              The runtime detects a broken upstream, checkpoints unacknowledged
              stream data, and moves the active transport to a warm standby.
            </p>
          </div>

          <div
            className="runtime-stage-grid grid grid-cols-1 lg:grid-cols-3 gap-6 w-full items-stretch"
            role="group"
            aria-label="Interactive three-stage runtime pipeline"
          >
            {loopSteps.map(([number, title, text, mechanism, headline], index) => (
              <article
                className={`loop-card runtime-stage-card min-w-0 p-6 sm:p-7 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs hover:border-zinc-300 transition-all flex flex-col justify-between h-full${runtimeStage === index ? " is-active" : ""}`}
                key={number}
              >
                <span className="fp-card-accent" aria-hidden="true" />
                <button
                  type="button"
                  className="runtime-stage-select"
                  aria-label={`Select stage ${number}: ${title}`}
                  aria-pressed={runtimeStage === index}
                  onClick={() => setRuntimeStage(index)}
                >
                  <span className="loop-number">{number}</span>
                  <span>{title}</span>
                </button>
                {index === 0 ? (
                  <SignalDetectionDiagram />
                ) : index === 1 ? (
                  <RingBufferDiagram />
                ) : (
                  <WorkerHandoffDiagram />
                )}
                <h3>{headline}</h3>
                <p>{highlightMetrics(text)}</p>
                <span className="runtime-stage-mechanism inline-flex items-center px-2.5 py-1 rounded-md bg-zinc-100 border border-zinc-200/80 text-[11px] font-mono font-medium text-zinc-700 w-fit mt-4">
                  {mechanism}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <IntegrationSwitcher />

      <section className="section section-muted scroll-mt-24" id="comparison">
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <span id="compare" className="block scroll-mt-24" aria-hidden="true" />
          <div className="section-heading">
            <span className="section-kicker">WHY FAULTPLANE IS DIFFERENT</span>
            <h2>Live session continuity at the OS layer.</h2>
            <p>
              This comparison describes the intended architectural boundary.
              Review the public daemon&apos;s registered routes before directing
              model-provider traffic through it.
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

      <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <BenchmarkExplorer />
      </div>

      <section className="section section-muted scroll-mt-24" id="why">
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 why-grid grid grid-cols-1 lg:grid-cols-12">
          <div className="section-heading lg:col-span-5">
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

          <div className="why-panel lg:col-span-7">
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


      <section className="section section-muted scroll-mt-24" id="control-plane">
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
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



      <FailureLabWorkspace />

      <section className="section reference-topology-section scroll-mt-24" id="architecture">
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="section-heading reference-topology-heading">
            <span className="section-kicker">
              REFERENCE TOPOLOGY / EXAMPLE
            </span>

            <h2>Explore FaultPlane&apos;s three runtime layers.</h2>

            <p>
                Select a layer to highlight its role in the reference topology.
                Recovery behavior depends on your protocol and deployment.
            </p>
          </div>

          <div className="reference-topology-grid grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="reference-topology-layers lg:col-span-5 flex flex-col justify-between gap-3">
              {runtimeLayers.map((layer, index) => {
                const descriptions = [
                  "Coordinates the local process and recovery workflow.",
                  "Observes connection state and transport boundaries.",
                  "Adds supported kernel-level network and workload controls.",
                ];
                const icons = [
                  <Zap key="daemon" size={17} />,
                  <Shield key="socket" size={17} />,
                  <Network key="transport" size={17} />,
                ];

                return (
                  <button
                    type="button"
                    className={`reference-topology-layer p-4 rounded-xl border ${
                      architectureLayer === index ? "is-active" : ""
                    }`}
                    key={layer}
                    aria-pressed={architectureLayer === index}
                    onClick={() => setArchitectureLayer(index)}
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
                  architectureLayer === 0 ? "is-highlighted" : ""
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
                    architectureLayer === 1 ? "is-highlighted" : ""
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
                    architectureLayer === 1 ? "is-highlighted" : ""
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
                    architectureLayer === 1 ? "is-highlighted" : ""
                  }`}
                >
                  <div className="reference-topology-worker-heading">
                    <strong>worker-02</strong>
                    <span className="reference-topology-state is-green">
                      STANDBY · READY
                    </span>
                  </div>
                  <span className="reference-topology-worker-detail">
                    Serving the recovered stream
                  </span>
                </div>
              </div>
              <div
                className={`reference-topology-node reference-node-shield ${
                  architectureLayer === 2 ? "is-highlighted" : ""
                }`}
              >
                <strong>FaultPlane Shield™</strong>
                <span>eBPF / XDP policy layer · supported deployments</span>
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



      <EngineeringProof />
      <BenefitsGrid />

      <section className="section section-muted scroll-mt-24" id="faultplane-shield">
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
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
                Configured $/hr token cap
              </span>
              <span className="rounded-md border border-[#FBBC04] bg-[#FFF8E1] px-2.5 py-1 font-mono text-xs font-semibold text-[#765800]">
                Workload-specific policy
              </span>
            </div>
          </div>

          <div
            className="fp-shield-grid grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch"
            style={{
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
                span: "md:col-span-7",
              },
              {
                number: "02",
                title: "Rust Token-Runaway Cap",
                text: "Limits token spend and sheds GPU load before runaway loops exceed the configured budget.",
                badge: "RUST · RATE LIMIT",
                Icon: Zap,
                accent: "#34a853",
                iconBackground: "#ecfdf5",
                span: "md:col-span-5",
              },
            ].map((capability) => (
              <article
                className={`fp-feature-card flex flex-col justify-between h-full text-left col-span-1 ${capability.span}`}
                key={capability.number}
                style={{ ...alignedCardStyle, gap: "20px", textAlign: "left", padding: "24px", border: "1px solid #e2e8f0", borderRadius: "16px" }}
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
              FaultPlane Shield™ Pro is listed at $299/mo plus $29 per node. Confirm scope and terms before purchase.
            </p>
            <a
              href="mailto:deveshchauhan00001@gmail.com?subject=FaultPlane%20Commercial%20License"
              className="button button-dark"
              style={{ background: "#1a73e8" }}
            >
              Request Commercial License <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <PricingRoadmap />

      <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <PolicyGenerator />
      </div>

      <section className="section scroll-mt-24" id="developers">
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 developer-grid">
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
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 teams-grid">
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

      <section className="section guides-resource-section scroll-mt-24">
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <GuideCards />
        </div>
      </section>

      <EngineeringUpdates />

      <BottomConversionBanner />
      <QuickstartDock />

      <section className="section faq-section scroll-mt-24" id="faq">
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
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
                "Can I point an OpenAI or Anthropic SDK at the current daemon?",
                "Not with the public Go gateway as currently published: its router does not register an OpenAI-compatible /v1 chat-completions endpoint. The quickstart documents the routes that are present.",
              ],
              [
                "Are in-flight tokens lost during recovery?",
                "FaultPlane tracks stream offsets and checkpoint state to support recovery. Confirm token continuity with your protocol, model provider, and workload.",
              ],
              [
                "What powers FaultPlane Shield™?",
                "Shield is a proprietary, closed-source commercial engine built with Rust and Linux eBPF/XDP for kernel-level protection and workload controls.",
              ],
              [
                "What is the healthy-path latency?",
                "Healthy traffic follows the configured transport path. Recovery latency depends on the worker, network, and deployment; measure it in your environment.",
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
