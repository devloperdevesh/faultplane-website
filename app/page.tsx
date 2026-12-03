"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PricingRoadmap } from "../components/LossImpactExperience";
import FailureLabWorkspace from "../components/FailureLabWorkspace";
import GuideCards from "../components/GuideCards";
import BenchmarkExplorer from "../components/BenchmarkExplorer";
import PolicyGenerator from "../components/PolicyGenerator";
import QuickstartDock from "../components/QuickstartDock";
import CopyCommand, { CopyCommandPill } from "../components/CopyCommand";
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
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Check,
  Layers3,
  Network,
  Pause,
  Play,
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

const faqEntries = [
  {
    number: "01",
    question: "How is FaultPlane different from LiteLLM, Nginx, or Temporal?",
    answer:
      "Gateways such as LiteLLM and Nginx operate at the request boundary; workflow engines such as Temporal coordinate application workflows and usually require application-level integration. FaultPlane is a Go session runtime focused on Linux transport signals and stream-offset tracking. For supported proxy routes, integration can use a base-URL change instead of a workflow-SDK rewrite.",
  },
  {
    number: "02",
    question: "Does FaultPlane work with serverless GPUs or hosted model APIs without kernel access?",
    answer:
      "The Go runtime can run in userspace without root privileges. eBPF/XDP protection requires a compatible Linux host with the required capabilities. A hosted or serverless model endpoint can be used only when its traffic can be routed through a FaultPlane endpoint; provider-specific routing and recovery must be validated for the deployment.",
  },
  {
    number: "03",
    question: "Can eBPF/XDP programs cause a Linux kernel panic?",
    answer:
      "The Linux eBPF verifier checks programs before loading, including control flow and memory-access constraints. That safety check reduces risk, but it is not a blanket guarantee against every kernel, driver, or hardware failure; validate Shield on the supported kernel configurations you plan to run.",
  },
  {
    number: "04",
    question: "What prevents FaultPlane from becoming a single point of failure?",
    answer:
      "The public deployment guidance does not define active-active replicas with shared checkpoint state or a universal fail-open guarantee. Treat proxy-node availability as part of your deployment architecture: use your orchestrator and health checks, then test node-loss and upstream-failure behavior before production.",
  },
  {
    number: "05",
    question: "How are external tool calls and side effects handled?",
    answer:
      "FaultPlane can track acknowledged stream progress, but that does not make external tool execution exactly-once. Add application-level idempotency keys or deduplication and reconcile side effects before retrying a tool call; the runtime does not promise to inject Idempotency-Key headers automatically.",
  },
  {
    number: "06",
    question: "How does FaultPlane scale across large multi-GPU clusters?",
    answer:
      "The runtime uses per-connection Go ring buffers without a shared global mutex, while Shield can apply packet filtering through XDP on supported Linux hosts. Practical capacity depends on buffer sizing, CPU, memory, network conditions, and workload; benchmark the target cluster and treat the ring buffer as runtime state, not a distributed durable workflow database.",
  },
  {
    number: "07",
    question: "Why won't cloud providers or model APIs replace this?",
    answer:
      "A provider can manage requests to its own service, but continuity across providers or between a hosted API and a self-hosted model needs routing and session state outside any one provider. Spot GPU capacity is also interruptible by design, so recovery behavior should be validated in the workload's deployment environment.",
  },
  {
    number: "08",
    question: "What is open source and what is commercial?",
    answer:
      "The Go session runtime is Apache-2.0 and can be self-hosted. Commercial FaultPlane Shield™ adds supported-deployment eBPF/XDP protections, fleet controls, configurable spend limits, and hosted Control Plane features; confirm the exact capabilities and support in the selected plan.",
  },
] as const;

const kernelStages = [
  {
    label: "SIGNAL",
    color: "#1A73E8",
    title: "Observe socket state",
    mechanism: "EPOLLRDHUP + TCP_INFO event observation",
    detail:
      "Watch connection-close and TCP state signals at the socket boundary; available signals vary by kernel and workload.",
  },
  {
    label: "STATE",
    color: "#FBBC04",
    title: "Track stream offsets",
    mechanism: "Go runtime checkpoint and ring-buffer model",
    detail:
      "Represent acknowledged stream progress in the runtime; resumability depends on protocol and application semantics.",
  },
  {
    label: "POLICY",
    color: "#EA4335",
    title: "Evaluate standby readiness",
    mechanism: "Deployment-defined health and latency policy",
    detail:
      "Choose an eligible target from configured health and placement signals; policy inputs are deployment-specific.",
  },
  {
    label: "RECOVERY",
    color: "#34A853",
    title: "Validate transport recovery",
    mechanism: "Standby handoff · measure in your environment",
    detail:
      "Inspect recovery behavior and timing with your own provider, protocol, kernel, and workload before relying on it.",
  },
];

const runtimeLayers = [
  {
    title: "Go Session Runtime",
    description: "Coordinates local process state and recovery workflow.",
    color: "#1A73E8",
    tags: ["Lock-Free Ring Buffer", "Zero SDK Changes"],
  },
  {
    title: "Linux Socket & Transport",
    description: "Observes connection health at the transport boundary.",
    color: "#B45309",
    tags: ["EPOLLRDHUP", "TCP_INFO", "Socket Boundary"],
  },
  {
    title: "FaultPlane Shield™ eBPF/XDP",
    description: "Applies supported kernel-level network and workload controls.",
    color: "#137333",
    tags: ["Rust + eBPF/XDP", "$/hr Token Cap"],
  },
];

const comparisonRows = [
  ["Integration", "Gateway configuration", "Application workflow SDK", "Published local management API"],
  ["Live session failure", "A request retry can restart an active stream", "Application-defined recovery", "Checkpoint-led transport recovery for supported sessions"],
  ["Recovery point", "Request boundary", "Application checkpoint", "Live socket and stream state"],
  ["Tokens lost mid-flight", "A retry can replay generated tokens", "Recovery follows application checkpoints", "Resume from recorded offsets for supported protocols"],
  ["Handoff", "Request retry", "Workflow-defined replay", "Standby promotion from the last acknowledged checkpoint"],
];

const comparisonHeaders = [
  { title: "Capability", subtext: "Failure behavior" },
  { title: "Stateless HTTP Gateways", subtext: "Standard API & reverse proxies" },
  { title: "Application Workflow SDKs", subtext: "Code-intrusive state frameworks" },
  { title: "FaultPlane", subtext: "Go runtime + Rust eBPF Shield™" },
];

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

function SignalDetectionDiagram({ isActive }: { isActive: boolean }) {
  return (
    <div
      className={`stage-diagram stage-diagram-signal min-h-[160px] rounded-xl border border-rose-200/60 bg-gradient-to-br from-rose-50/70 via-white to-zinc-50 p-4 flex flex-col justify-center${isActive ? " is-active" : ""}`}
      role="img"
      aria-label="Illustrative event trace: socket 14 transitions from healthy to timed out"
    >
      <div className="stage-diagram-topline">
        <code>socket_fd=14 · EPOLLRDHUP</code>
        <span className="stage-fault-label">
          <i className="stage-fault-dot" aria-hidden="true" />
          FAULT SIGNAL
        </span>
      </div>
      <div className="stage-signal-sequence">
        <span className="stage-signal-state is-healthy">200 OK</span>
        <svg aria-hidden="true" width="28" height="14" viewBox="0 0 28 14">
          <path className="stage-signal-arrow" d="M1 7h23m-5-5 5 5-5 5" />
        </svg>
        <span className="stage-signal-state is-timeout">TIMEOUT_ERR</span>
      </div>
      <div className="stage-diagram-caption">
        ILLUSTRATIVE SIGNAL TRANSITION
      </div>
    </div>
  );
}

function RingBufferDiagram({ isActive }: { isActive: boolean }) {
  const slots = ["0x01", "0x02", "0x03", "0x04", "0x05", "0x06"];

  return (
    <div
      className={`stage-diagram stage-diagram-checkpoint min-h-[160px] rounded-xl border border-blue-200/60 bg-gradient-to-br from-blue-50/70 via-white to-indigo-50/50 p-4 flex flex-col justify-center${isActive ? " is-active" : ""}`}
      role="img"
      aria-label="Illustrative six-slot ring buffer with the cursor at slot 0x04"
    >
      <div className="stage-buffer-heading">
        <span>LOCK-FREE RING BUFFER</span>
        <span>6 SLOTS</span>
      </div>
      <div className="stage-buffer-slots">
        {slots.map((slot, index) => (
          <div
            className={`stage-buffer-slot${index === 3 ? " is-cursor" : ""}`}
            key={slot}
          >
            <span>{slot}</span>
            {index === 3 && <span>CURSOR</span>}
          </div>
        ))}
      </div>
      <span className="stage-checkpoint-pill">
        CHECKPOINT OFFSET TRACKED
      </span>
    </div>
  );
}

function WorkerHandoffDiagram({ isActive }: { isActive: boolean }) {
  return (
    <div
      className={`stage-diagram stage-diagram-handoff min-h-[160px] rounded-xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/50 p-4 flex flex-col justify-center${isActive ? " is-active" : ""}`}
      role="img"
      aria-label="Worker 01 offline; stream is handed off to active worker 02. Measure promotion time in your deployment."
    >
      <div className="stage-worker-pair">
        <div className="stage-worker-node is-offline">
          <strong>worker-01</strong>
          <span>OFFLINE</span>
        </div>
        <div className="stage-worker-node is-active">
          <strong>worker-02</strong>
          <span>ACTIVE · RECOVERED</span>
        </div>
      </div>
      <svg
        className="stage-handoff-arrow w-full max-w-full h-auto"
        aria-hidden="true"
        width="100%"
        height="34"
        viewBox="0 0 320 34"
        preserveAspectRatio="none"
      >
        <defs>
          <marker id="worker-flow-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0 0 6 3 0 6" fill="none" stroke="#059669" strokeWidth="1.2" />
          </marker>
          <linearGradient id="worker-flow-gradient">
            <stop offset="0%" stopColor="#1a73e8" />
            <stop offset="100%" stopColor="#34a853" />
          </linearGradient>
        </defs>
        <path
          className="stage-handoff-path"
          d="M44 3 C92 30 225 30 276 3"
          fill="none"
          stroke="url(#worker-flow-gradient)"
          strokeWidth="2"
          strokeDasharray="6 5"
          markerEnd="url(#worker-flow-arrow)"
        />
      </svg>
      <span className="stage-handoff-pill">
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

type StackLogo = {
  src: string;
  width: number;
  height: number;
};

type StackBadge = {
  id: string;
  label: string;
  logos: StackLogo[];
};

const stackBadges: StackBadge[] = [
  {
    id: "openai",
    label: "OpenAI",
    logos: [{ src: "/stack-logos/openai.svg", width: 24, height: 24 }],
  },
  {
    id: "anthropic",
    label: "Anthropic",
    logos: [{ src: "/stack-logos/anthropic.svg", width: 24, height: 24 }],
  },
  {
    id: "vllm",
    label: "vLLM",
    logos: [
      {
        src: "/stack-logos/vllm.svg",
        width: 1600,
        height: 525,
      },
    ],
  },
  {
    id: "hugging-face-tgi",
    label: "Hugging Face TGI",
    logos: [
      {
        src: "/stack-logos/huggingface.svg",
        width: 1500,
        height: 1500,
      },
    ],
  },
  {
    id: "langgraph",
    label: "LangGraph",
    logos: [
      {
        src: "/stack-logos/langgraph.svg",
        width: 189,
        height: 40,
      },
    ],
  },
  {
    id: "langchain",
    label: "LangChain",
    logos: [
      {
        src: "/stack-logos/langchain.svg",
        width: 189,
        height: 40,
      },
    ],
  },
  {
    id: "crewai",
    label: "CrewAI",
    logos: [{ src: "/stack-logos/crewai.svg", width: 24, height: 24 }],
  },
  {
    id: "linux-ebpf",
    label: "Linux & eBPF",
    logos: [
      { src: "/stack-logos/linux.svg", width: 24, height: 24 },
      {
        src: "/stack-logos/ebpf.svg",
        width: 106,
        height: 37,
      },
    ],
  },
];

function LiveControlPlaneWidget() {
  const [activeTab, setActiveTab] = useState<ConsoleTab>("topology");
  const [enabledRules, setEnabledRules] = useState([true, true, true]);
  const [offsets, setOffsets] = useState(checkpointSessions.map(({ offset }) => offset));
  const [faultInjected, setFaultInjected] = useState(false);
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
        <div className="fp-console-titlebar-leading">
          <span className="fp-console-window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="fp-console-path">
            console.faultplane.io / clusters / prod-gpu-mumbai-01
          </span>
        </div>
        <div className="fp-console-header-actions">
          <span className="fp-console-health">
            <i aria-hidden="true" />
            PREVIEW TELEMETRY
          </span>
          <button
            type="button"
            className="fp-console-fault-button"
            aria-pressed={faultInjected}
            onClick={() => setFaultInjected((current) => !current)}
          >
            {faultInjected ? "Reset fault simulation" : "Inject Fault on gpu-worker-01"}
          </button>
          <a
            className="fp-console-link"
            href="https://faultplane.vercel.app/login"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Live Workspace <ArrowRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      <p className="fp-console-preview-note" style={{ padding: "10px 18px 0" }}>
        Interactive preview · simulated worker state only; no live cluster is connected.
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
              <svg className="fp-console-network w-full max-w-full h-auto" aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none">
                <path className={`fp-console-network-route${faultInjected ? " is-fault" : ""}`} d="M165 50H500" />
                <path className={`fp-console-network-route${faultInjected ? " is-recovery" : ""}`} d="M500 50H835" />
                {!reducedMotion && (
                  <>
                    <circle r="4" fill={faultInjected ? "#EA4335" : "#1A73E8"}>
                      <animateMotion dur="3s" repeatCount="indefinite" path="M165 50H500" />
                    </circle>
                    <circle r="4" fill="#34A853">
                      <animateMotion dur="3.6s" repeatCount="indefinite" path="M500 50H835" />
                    </circle>
                  </>
                )}
              </svg>
              <article className={`fp-console-node fp-console-node-worker${faultInjected ? " is-fault" : " is-active"} lg:col-span-4`}>
                <span className={faultInjected ? "fp-node-fault" : "fp-node-healthy"}>
                  {faultInjected ? "SIMULATED FAULT · TRAPPED" : "PRIMARY · HEALTHY"}
                </span>
                <h3>gpu-worker-01</h3>
                <p>
                  {faultInjected ? "Fault state shown for preview only." : "Illustrative active stream owner."}
                </p>
                <span className={`fp-console-badge${faultInjected ? " is-fault" : ""}`}>
                  {faultInjected ? "FAULT TRAPPED" : "ACTIVE STREAM OWNER"}
                </span>
              </article>
              <article className={`fp-console-node fp-console-node-worker${faultInjected ? " is-active" : " is-standby"} lg:col-span-4`}>
                <span className={faultInjected ? "fp-node-healthy" : "fp-node-standby"}>
                  {faultInjected ? "PROMOTED IN SIMULATION" : "STANDBY · SAMPLE"}
                </span>
                <h3>gpu-worker-02</h3>
                <p>
                  {faultInjected ? "Illustrative active stream owner." : "Illustrative standby target."}
                </p>
                <span className={`fp-console-badge${faultInjected ? " is-green" : " is-neutral"}`}>
                  {faultInjected ? "ACTIVE STREAM OWNER" : "STANDBY"}
                </span>
              </article>
              <article className="fp-console-node lg:col-span-4">
                <span className="fp-node-policy">POLICY PREVIEW</span>
                <h3>faultplane-shield-xdp</h3>
                <p>Illustrative protection and admission layer.</p>
                <span className="fp-console-badge is-neutral">PREVIEW</span>
              </article>
            </div>
            <p className="sr-only" aria-live="polite">
              {faultInjected
                ? "Fault simulation enabled. Worker one is shown fault trapped and worker two as the active stream owner."
                : "Fault simulation reset. Worker one is shown as the active stream owner and worker two as standby."}
            </p>
            <div className="fp-console-metrics">
              <div className="fp-console-live-chart">
                <div className="fp-console-chart-heading">
                  <span>STREAM OFFSET &amp; TRAFFIC TRACE</span>
                  <span>ILLUSTRATIVE DATA</span>
                </div>
                <svg
                  className="fp-console-chart w-full max-w-full h-auto"
                  viewBox="0 0 720 120"
                  role="img"
                  aria-label="Illustrative stream offset and traffic trace shown as a simulated preview"
                  preserveAspectRatio="none"
                >
                  <path className="fp-console-chart-grid" d="M0 24H720M0 60H720M0 96H720" />
                  <path
                    className="fp-console-chart-traffic"
                    d={faultInjected
                      ? "M0 70 C55 68 70 35 125 43 S200 74 250 56 S325 36 370 61 S430 91 475 72 S540 42 585 64 S655 79 720 42"
                      : "M0 69 C55 62 70 42 125 51 S200 58 250 47 S325 32 370 45 S430 67 475 53 S540 35 585 46 S655 60 720 38"}
                  />
                  <path
                    className="fp-console-chart-offset"
                    d="M0 96 C55 91 78 87 125 83 S195 80 250 72 S322 69 370 62 S430 57 475 51 S540 47 585 39 S655 35 720 27"
                  />
                  {!reducedMotion && (
                    <circle className="fp-console-chart-cursor" cx="240" r="4" cy={faultInjected ? "61" : "45"}>
                      <animateMotion dur="5s" repeatCount="indefinite" path="M0 60H720" />
                    </circle>
                  )}
                </svg>
                <div className="fp-console-chart-legend">
                  <span><i className="is-traffic" />Traffic shape · example</span>
                  <span><i className="is-offset" />Sample offset · {offsets[0].toLocaleString("en-US")} B</span>
                  <span>Latency varies by deployment</span>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === "checkpoints" && (
          <div className="fp-console-checkpoints">
            <div className="w-full max-w-full overflow-x-auto -mx-1 px-1">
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

const marketPositions = [
  {
    id: "gateway",
    category: "STATELESS GATEWAYS",
    status: "HTTP / REQUEST LAYER",
    tone: "coral",
    title: "LiteLLM · Nginx · Envoy",
    summary:
      "Gateways route and retry HTTP requests. Recovering a full in-flight agent task, including its application and tool state, requires state handling beyond request routing.",
    href: "/guides/stateless-gateways-live-llm-streams",
    link: "Read about stream recovery",
    featured: false,
  },
  {
    id: "workflow",
    category: "WORKFLOW ENGINES",
    status: "APPLICATION / WORKFLOW STATE",
    tone: "amber",
    title: "Temporal · Restate",
    summary:
      "Workflow engines persist application execution through their own APIs and programming models. Adopting one can involve expressing work in framework-specific primitives; migration effort varies by stack.",
    href: "/architecture",
    link: "Review the architecture",
    featured: false,
  },
  {
    id: "faultplane",
    category: "OS-BOUNDARY SESSION RUNTIME",
    status: "TRANSPORT-STATE RECOVERY DESIGN",
    tone: "green",
    title: "FaultPlane",
    summary:
      "OS-boundary Go session runtime with optional Rust + Linux eBPF/XDP kernel protection. Checkpoints live stream offsets in a lock-free ring buffer and hot-swaps failed workers with 0 lines of SDK code changed.",
    href: "/architecture",
    link: "Explore the architecture",
    featured: true,
  },
] as const;

function PositioningCard({
  position,
}: {
  position: (typeof marketPositions)[number];
}) {
  const card = (
    <article
      className={`blue-ocean-card h-full flex flex-col justify-between${position.featured ? " blue-ocean-card-featured" : ""}`}
    >
      <div className="blue-ocean-card-topline">
        <span className="blue-ocean-category">{position.category}</span>
        <span className={`blue-ocean-status blue-ocean-status-${position.tone}`}>
          {position.status}
        </span>
      </div>
      <PositioningDiagram type={position.id} />
      <h3>{position.title}</h3>
      <p>{position.summary}</p>
      <Link
        className="blue-ocean-link relative z-20 cursor-pointer inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A73E8] transition-transform hover:translate-x-0.5"
        href={position.href}
      >
        {position.link} <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );

  if (!position.featured) return card;

  return (
    <div className="blue-ocean-featured-frame" key={position.id}>
      {card}
    </div>
  );
}

function PositioningDiagram({
  type,
}: {
  type: (typeof marketPositions)[number]["id"];
}) {
  const labels = {
    gateway: "Illustrative request gateway path with a broken stream segment",
    workflow: "Illustrative application code enclosed by a workflow SDK",
    faultplane: "Illustrative transport path across the OS socket boundary",
  };

  return (
    <div className={`blue-ocean-diagram blue-ocean-diagram-${type}`}>
      <svg
        className="w-full max-w-full h-auto"
        viewBox="0 0 480 96"
        role="img"
        aria-label={labels[type]}
        preserveAspectRatio="xMidYMid meet"
      >
        {type === "gateway" && (
          <>
            <rect className="blue-ocean-diagram-node" x="16" y="27" width="92" height="38" rx="9" />
            <text className="blue-ocean-diagram-label" x="62" y="50" textAnchor="middle">CLIENT</text>
            <path className="blue-ocean-diagram-line" d="M108 46H173" />
            <rect className="blue-ocean-diagram-node" x="173" y="27" width="110" height="38" rx="9" />
            <text className="blue-ocean-diagram-label" x="228" y="50" textAnchor="middle">HTTP ROUTE</text>
            <path className="blue-ocean-diagram-break" d="M283 46H340" />
            <path className="blue-ocean-diagram-cross" d="m306 37 18 18m0-18-18 18" />
            <rect className="blue-ocean-diagram-node" x="350" y="27" width="114" height="38" rx="9" />
            <text className="blue-ocean-diagram-label" x="407" y="50" textAnchor="middle">WORKER</text>
            <text className="blue-ocean-diagram-caption" x="305" y="82" textAnchor="middle">REQUEST RETRY ≠ SESSION RESTORE</text>
          </>
        )}
        {type === "workflow" && (
          <>
            <rect className="blue-ocean-diagram-node" x="22" y="27" width="90" height="38" rx="9" />
            <text className="blue-ocean-diagram-label" x="67" y="50" textAnchor="middle">APP CODE</text>
            <path className="blue-ocean-diagram-line" d="M112 46H150" />
            <rect className="blue-ocean-diagram-wrapper" x="150" y="14" width="184" height="64" rx="12" />
            <text className="blue-ocean-diagram-caption" x="242" y="29" textAnchor="middle">WORKFLOW SDK</text>
            <rect className="blue-ocean-diagram-node" x="169" y="38" width="146" height="27" rx="7" />
            <text className="blue-ocean-diagram-label" x="242" y="56" textAnchor="middle">DURABLE EXECUTION</text>
            <path className="blue-ocean-diagram-line" d="M334 46H372" />
            <rect className="blue-ocean-diagram-node" x="372" y="27" width="90" height="38" rx="9" />
            <text className="blue-ocean-diagram-label" x="417" y="50" textAnchor="middle">WORKER</text>
          </>
        )}
        {type === "faultplane" && (
          <>
            <rect className="blue-ocean-diagram-node" x="18" y="27" width="88" height="38" rx="9" />
            <text className="blue-ocean-diagram-label" x="62" y="50" textAnchor="middle">AGENT</text>
            <path className="blue-ocean-diagram-live-line" d="M106 46H184" />
            <rect className="blue-ocean-diagram-shield" x="184" y="25" width="116" height="42" rx="11" />
            <text className="blue-ocean-diagram-label" x="242" y="43" textAnchor="middle">OS SOCKET</text>
            <text className="blue-ocean-diagram-caption" x="242" y="57" textAnchor="middle">INTENDED PATH</text>
            <path className="blue-ocean-diagram-live-line" d="M300 46H376" />
            <rect className="blue-ocean-diagram-node" x="376" y="27" width="88" height="38" rx="9" />
            <text className="blue-ocean-diagram-label" x="420" y="50" textAnchor="middle">STANDBY</text>
            <circle className="blue-ocean-diagram-pulse" cx="130" cy="46" r="4" />
          </>
        )}
      </svg>
    </div>
  );
}

function BlueOceanPositioning() {
  return (
    <section
      aria-labelledby="blue-ocean-heading"
      className="section blue-ocean-positioning-section scroll-mt-24"
      id="market-positioning"
    >
      <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="section-heading">
          <span className="section-kicker">
            A DISTINCT LAYER FOR SESSION CONTINUITY
          </span>
          <h2 id="blue-ocean-heading">
            A different boundary from gateways and workflow engines.
          </h2>
          <p>
            Gateways route requests, workflow SDKs persist application state,
            and FaultPlane focuses on transport recovery at the OS boundary.
            Each layer complements the others in a production agent stack.
          </p>
        </div>
        <div className="blue-ocean-grid">
          {marketPositions.map((position) => (
            <PositioningCard key={position.id} position={position} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DeveloperWorkflowShowcase() {
  return (
    <section
      aria-labelledby="developer-workflow-heading"
      className="section developer-workflow-section scroll-mt-24"
      id="developer-workflows"
    >
      <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="section-heading">
          <span className="section-kicker">DEVELOPER WORKFLOWS</span>
          <h2 id="developer-workflow-heading">
            Start the daemon. Verify a documented route.
          </h2>
          <p>
            Follow the local quickstart, then check the routes exposed by the
            current public Go daemon before wiring model-provider traffic.
          </p>
        </div>

        <div className="developer-workflow-grid">
          <article className="developer-workflow-card">
            <div className="developer-workflow-visual developer-workflow-visual-terminal">
              <div className="developer-workflow-window-bar">
                <span className="developer-workflow-window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>LOCAL TERMINAL</span>
                <span className="developer-workflow-window-label">
                  GO RUNTIME
                </span>
              </div>
              <div className="developer-terminal-content" aria-label="Local daemon commands">
                <p>
                  <span aria-hidden="true">$</span> go build ./...
                </p>
                <p>
                  <span aria-hidden="true">$</span> go run ./cmd/daemon
                </p>
              </div>
              <div
                className="developer-terminal-trace"
                role="img"
                aria-label="Illustrative recovery flow from signal to checkpoint to standby."
              >
                <span className="developer-terminal-trace-caption">
                  <i aria-hidden="true" />
                  REFERENCE FLOW · SIGNAL → CHECKPOINT → STANDBY
                </span>
                <div className="developer-terminal-trace-steps" aria-hidden="true">
                  <span>SIGNAL</span>
                  <ArrowRight size={13} />
                  <span>CHECKPOINT</span>
                  <ArrowRight size={13} />
                  <span>STANDBY</span>
                </div>
              </div>
              <Link
                className="developer-workflow-action relative z-20 cursor-pointer"
                href="/quickstart"
              >
                <span className="developer-workflow-action-label">
                  <Terminal size={15} aria-hidden="true" />
                  RUN THE LOCAL DAEMON
                </span>
                <span className="developer-workflow-action-icon">
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </div>
            <div className="developer-workflow-copy">
              <span className="developer-workflow-eyebrow">01 / LOCAL RUNTIME</span>
              <h3>Build and run the public Go daemon.</h3>
              <p>
                Start with the repository quickstart for the supported local
                configuration and route map.
              </p>
            </div>
          </article>

          <article className="developer-workflow-card">
            <div className="developer-workflow-visual developer-workflow-visual-editor">
              <div className="developer-editor-window">
                <div className="developer-editor-header">
                  <span className="developer-editor-tab">health-check.sh</span>
                  <span className="developer-editor-route">DOCUMENTED ROUTE</span>
                </div>
                <div className="developer-editor-code">
                  <span className="developer-editor-line-number">01</span>
                  <code>
                    <span className="developer-editor-command">curl</span>{" "}
                    http://localhost:8080/health
                  </code>
                </div>
              </div>
              <a
                className="developer-workflow-action relative z-20 cursor-pointer"
                href="https://faultplane.vercel.app/signup"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="developer-workflow-action-label">
                  GET STARTED WITH FAULTPLANE
                </span>
                <span className="developer-workflow-action-icon">
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </a>
            </div>
            <div className="developer-workflow-copy">
              <span className="developer-workflow-eyebrow">02 / API CHECK</span>
              <h3>Confirm the route before integrating.</h3>
              <p>
                The published Go daemon provides local health and telemetry
                routes. See the API reference for current endpoints and
                provider-integration options.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [dailyAgentRuns, setDailyAgentRuns] = useState(300);
  const [averageInferenceCost, setAverageInferenceCost] = useState(2.5);
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [runtimeStage, setRuntimeStage] = useState(0);
  const [runtimeSequencePlaying, setRuntimeSequencePlaying] = useState(false);
  const [architectureLayer, setArchitectureLayer] = useState(0);
  const [heroFailure, setHeroFailure] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const stageTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();
  const highlightedStep = hoveredStep ?? activeStep;
  const annualCrashLoss = Math.round(
    dailyAgentRuns * averageInferenceCost * 0.04 * 365,
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % kernelStages.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!runtimeSequencePlaying) return;

    const timer = window.setInterval(() => {
      setRuntimeStage((current) => (current + 1) % loopSteps.length);
    }, 600);

    return () => window.clearInterval(timer);
  }, [runtimeSequencePlaying]);

  return (
    <main className="w-full max-w-[100vw] overflow-x-clip homepage-main pb-24">
      <SiteNav />

      <section className="hero scroll-mt-24">
        <div className="hero-grid" />

        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 hero-inner grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-10 pb-16">
          <motion.div
            className="hero-copy lg:col-span-6 text-left"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="hero-brand-lockup group">
              <span className="hero-brand-emblem p-1.5 rounded-2xl bg-white border border-zinc-200/90 shadow-[0_6px_20px_rgba(26,115,232,0.14)] transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/icon.png"
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-xl object-cover"
                />
              </span>
              <span className="font-bold tracking-[-0.035em]">FaultPlane</span>
            </div>

            <div className="eyebrow hero-eyebrow-pill">
              <span className="eyebrow-dot" aria-hidden="true" />
              AUTONOMOUS AGENT CONTINUITY · SUB-KERNEL RUNTIME
            </div>

              <h1 className="break-words text-3xl leading-[1.08] tracking-[-0.035em] text-zinc-950 sm:text-4xl lg:text-[46px]">
                Keep AI agents <span className="hero-value-gradient">alive</span> when underlying servers <span className="hero-value-gradient">fail</span>.
            </h1>

            <p className="hero-sub text-[17px] text-zinc-600 leading-[1.6] mt-5 max-w-lg">
              FaultPlane focuses on OS-boundary runtime state, worker health,
              and recovery coordination. The published Go daemon provides
              local management and telemetry routes; the API reference lists
              its current integration surface.
            </p>

            <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                className="button fp-primary-cta rounded-full bg-[#1A73E8] hover:bg-[#1557B0] text-white font-semibold px-7 py-3.5 shadow-[0_8px_24px_rgba(26,115,232,0.32)] hover:shadow-[0_12px_32px_rgba(26,115,232,0.44)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-2.5 w-full justify-center sm:w-auto"
                href="https://faultplane.vercel.app/signup"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Started Free
                <ArrowRight size={16} />
              </a>

              <Link
                className="button button-light hero-quickstart-cta rounded-full bg-white border border-zinc-200/90 hover:border-zinc-400 hover:bg-zinc-50 text-zinc-900 font-semibold pl-2.5 pr-6 py-2 shadow-2xs hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2.5 w-full justify-center sm:w-auto"
                href="/quickstart"
              >
                <span className="hero-terminal-badge" aria-hidden="true">
                  <code>&gt;_</code>
                </span>
                Quickstart CLI
              </Link>
              <CopyCommandPill
                className="hero-command-pill"
                command="go run ./cmd/daemon"
              />
            </div>

            <div
              className="hero-scaling-bar grid grid-cols-1 sm:grid-cols-3 gap-3"
              aria-label="Deployment architecture targets"
            >
              <div className="hero-scaling-item">
                <span>SDK INTEGRATION TARGET</span>
                <strong>One-Line base_url</strong>
              </div>
              <div className="hero-scaling-item">
                <span>HORIZONTAL SCALE</span>
                <strong>Multi-GPU Cluster Failover</strong>
              </div>
              <div className="hero-scaling-item">
                <span>KERNEL POLICY</span>
                <strong>Kernel eBPF/XDP Token Caps</strong>
              </div>
            </div>

            <p className="hero-scaling-note">
              Designed for supported Linux hosts, compatible stream protocols,
              and deployments with configured worker health checks.
            </p>

          </motion.div>

          <div className="fp-hero-visual lg:col-span-6">
            <div className="logo-spectrum-card w-full max-w-[620px] rounded-2xl bg-gradient-to-br from-[#1A73E8] via-[#EA4335] to-[#34A853] p-[1.5px] shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
              <div className="logo-spectrum-inner hero-stream-card-content w-full rounded-[14px] bg-white p-4 sm:p-6">
                <div className="hero-simulation-controls">
                  <span className="hero-simulation-eyebrow">
                    LIVE STREAM FAILOVER · INTERACTIVE SIMULATION
                  </span>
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
                      {!heroFailure && (
                        <motion.span
                          layoutId="hero-mode-indicator"
                          className="hero-mode-indicator"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : {
                                  type: "spring",
                                  stiffness: 440,
                                  damping: 34,
                                }
                          }
                        />
                      )}
                      <span className="hero-mode-label">
                        <span className="hero-mode-dot" aria-hidden="true">
                          ●
                        </span>
                        Normal Stream
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={heroFailure}
                      onClick={() => setHeroFailure(true)}
                    >
                      {heroFailure && (
                        <motion.span
                          layoutId="hero-mode-indicator"
                          className="hero-mode-indicator"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : {
                                  type: "spring",
                                  stiffness: 440,
                                  damping: 34,
                                }
                          }
                        />
                      )}
                      <span className="hero-mode-label">
                        <Zap size={13} aria-hidden="true" />
                        Inject Worker-01 Crash
                      </span>
                    </button>
                  </div>
                  <span>Illustrative browser simulation · no live worker action</span>
                </div>
                <article className="hero-stream-comparison hero-stream-comparison-before rounded-xl bg-rose-50/60 p-4">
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
                    <span className="rounded bg-rose-100/80 px-2 py-0.5 font-mono font-semibold text-[#C5221F] whitespace-nowrap">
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
                    className="hero-routing-svg w-full max-w-full h-auto"
                    aria-hidden="true"
                    viewBox="0 0 360 128"
                  >
                    <path className="hero-routing-path hero-routing-client-path" d="M78 64H128" />
                    <path className="hero-routing-path hero-routing-primary-path" d="M228 64H250V36H278" />
                    <path className="hero-routing-path hero-routing-standby-path" d="M228 64H250V102H278" />
                    <g className={`hero-routing-fault${heroFailure ? " is-active" : ""}`}>
                      <circle cx="250" cy="36" r="6" />
                      <text x="250" y="21" textAnchor="middle">RDHUP</text>
                    </g>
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

                <div
                  className={`hero-live-progress${heroFailure ? " is-failed-over" : ""}`}
                  aria-hidden="true"
                >
                  <span className="hero-live-progress-track">
                    <i className="hero-live-progress-fill is-short" />
                  </span>
                  <span className="hero-live-progress-track">
                    <i className="hero-live-progress-fill is-medium" />
                  </span>
                  <span className="hero-live-progress-track">
                    <i className="hero-live-progress-fill is-long" />
                  </span>
                </div>

                <div
                  className={`hero-simulation-telemetry${heroFailure ? " is-failed-over" : ""}`}
                  role="status"
                  aria-live="polite"
                >
                  <div className="hero-simulation-signal">
                    <span className="hero-live-dot" aria-hidden="true" />
                    {heroFailure
                      ? "SIMULATED EPOLLRDHUP · FAULT TRAPPED"
                      : "STREAM HEALTHY · WORKER-01 ACTIVE"}
                  </div>
                  <div className="hero-simulation-metrics">
                    <span>
                      <small>HANDOFF</small>
                      <strong
                        className={`hero-simulation-handoff tabular-nums ${
                          heroFailure ? "is-recovered" : "is-healthy"
                        }`}
                      >
                        {heroFailure ? "9.4ms" : "0.4ms"}
                      </strong>
                    </span>
                    <span>
                      <small>TOKENS LOST</small>
                      <strong className="tabular-nums">
                        0
                      </strong>
                    </span>
                  </div>
                  <p>
                    Illustrative recovery timing; observed performance follows
                    the stream protocol, worker capacity, and deployment.
                  </p>
                </div>

                <article className="hero-stream-comparison hero-stream-comparison-after mt-3 rounded-xl bg-emerald-50/60 p-4">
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
                      {heroFailure ? "Illustrative checkpoint resume" : "Checkpoint path illustrated"}
                    </strong>
                  </p>
                </article>

                <div className="mt-4 border-t border-stone-200 pt-4 text-center font-mono text-[10px] font-medium uppercase tracking-wide text-stone-500">
                  Illustrative session flow{" "}
                  <span aria-hidden="true">·</span>{" "}
                  Supported recovery follows protocol and policy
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
        <div className="container compatibility-container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
          <p className="compatibility-heading mb-3 text-center font-mono text-xs uppercase tracking-wider text-stone-400">
            AI INFRASTRUCTURE ECOSYSTEMS
          </p>
          <div className="compatibility-items compatibility-items-single-row">
            {stackBadges.map(({ id, label, logos }) => (
              <span
                className="compatibility-item group relative h-[76px] min-w-0 rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_24px_rgba(15,23,42,0.04)] flex items-center justify-center hover:border-[#1A73E8]/40 hover:-translate-y-0.5 transition-all duration-300"
                key={id}
                role="img"
                aria-label={label}
                title={label}
              >
                <span
                  className="compatibility-mark compatibility-mark-composite"
                  aria-hidden="true"
                >
                  {logos.map(({ src, width, height }) => (
                    <Image
                      key={src}
                      src={src}
                      alt=""
                      width={width}
                      height={height}
                      className={`compatibility-logo h-8 w-auto object-contain opacity-90 transition-opacity group-hover:opacity-100 ${src.endsWith("ebpf.svg") ? "compatibility-logo-ebpf max-w-[84px]" : "max-w-[120px]"}`}
                    />
                  ))}
                </span>
                <span className="compatibility-tooltip" aria-hidden="true">
                  {label}
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <DeveloperWorkflowShowcase />
      <ProductShowcase />

      <section className="section section-muted scroll-mt-24" id="production-economics">
        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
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
                Estimates use a 4% mid-flight interruption rate across 365 days.
                Adjust the assumptions to model your workload&apos;s exposure.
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
        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
          <span id="platform" className="block scroll-mt-24" aria-hidden="true" />
          <div className="section-heading">
            <span className="section-kicker">
              RUNTIME, VISUALIZED · LIVE SESSION RECOVERY
            </span>

            <h2>A three-stage path from socket signal to standby.</h2>

            <div className="runtime-stage-heading-row">
              <p>
                The runtime detects a broken upstream, checkpoints unacknowledged
                stream data, and moves the active transport to a warm standby.
              </p>
              <button
                type="button"
                className="runtime-stage-play relative z-20 cursor-pointer"
                aria-pressed={runtimeSequencePlaying}
                onClick={() => setRuntimeSequencePlaying((playing) => !playing)}
              >
                {runtimeSequencePlaying ? <Pause size={14} /> : <Play size={14} />}
                {runtimeSequencePlaying
                  ? "Pause sequence"
                  : "Play 3-Stage Recovery Sequence"}
              </button>
            </div>
          </div>

          <div
            className="runtime-stage-grid grid grid-cols-1 lg:grid-cols-3 gap-6 w-full items-stretch"
            role="group"
            aria-label="Interactive three-stage runtime pipeline"
          >
            {loopSteps.map(([number, title, text, mechanism, headline], index) => (
              <article
                className={`loop-card runtime-stage-card min-w-0 p-6 sm:p-7 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs hover:border-zinc-300 transition-all flex flex-col justify-between h-full cursor-pointer${runtimeStage === index ? " is-active" : ""}`}
                key={number}
                onMouseEnter={() => setRuntimeStage(index)}
                onFocusCapture={() => setRuntimeStage(index)}
              >
                <span className="fp-card-accent" aria-hidden="true" />
                <button
                  type="button"
                  className="runtime-stage-select"
                  aria-label={`Select stage ${number}: ${title}`}
                  aria-pressed={runtimeStage === index}
                  onClick={() => {
                    setRuntimeSequencePlaying(false);
                    setRuntimeStage(index);
                  }}
                >
                  <span className="loop-number">{number}</span>
                  <span>{title}</span>
                </button>
                {index === 0 ? (
                  <SignalDetectionDiagram isActive={runtimeStage === index} />
                ) : index === 1 ? (
                  <RingBufferDiagram isActive={runtimeStage === index} />
                ) : (
                  <WorkerHandoffDiagram isActive={runtimeStage === index} />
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
      <BlueOceanPositioning />

      <section className="section section-muted scroll-mt-24" id="comparison">
        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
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

          <div className="comparison-table-scroll w-full max-w-full overflow-x-auto -mx-1 px-1 rounded-2xl border border-zinc-200" style={{ marginTop: "32px" }}>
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
              <colgroup>
                <col />
                <col />
                <col />
                <col className="comparison-featured-column" />
              </colgroup>
              <thead>
                <tr>
                  {comparisonHeaders.map(({ title, subtext }, index) => (
                    <th
                      key={title}
                      scope="col"
                      className={index === 3 ? "comparison-featured-cell" : undefined}
                      style={{
                        padding: "18px 16px",
                        background: index === 3 ? "transparent" : "#f8fafc",
                        borderBottom: "1px solid rgba(226, 232, 240, 0.9)",
                        borderLeft: index === 3 ? "1px solid rgba(37, 99, 235, 0.18)" : undefined,
                        borderRight: index === 3 ? "1px solid rgba(37, 99, 235, 0.18)" : undefined,
                        color: index === 3 ? "#0f172a" : "#334155",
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
                        className={index === 3 ? "comparison-featured-cell" : undefined}
                        style={{
                          padding: "16px",
                          borderBottom: "1px solid rgba(226, 232, 240, 0.9)",
                          background: index === 3 ? "transparent" : "#fff",
                          borderLeft: index === 3 ? "1px solid rgba(37, 99, 235, 0.18)" : undefined,
                          borderRight: index === 3 ? "1px solid rgba(37, 99, 235, 0.18)" : undefined,
                          color: index === 3 ? "#0f172a" : "#475569",
                          fontSize: "13px",
                          fontWeight: index === 3 ? 650 : 450,
                          lineHeight: 1.5,
                          verticalAlign: "top",
                        }}
                      >
                        {index === 3 ? (
                          <span className="comparison-featured-content">
                            <span className="comparison-check-badge" aria-hidden="true">
                              <Check size={12} />
                            </span>
                            <span>{highlightMetrics(cell)}</span>
                          </span>
                        ) : (
                          highlightMetrics(cell)
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
        <BenchmarkExplorer />
      </div>

      <section className="section section-muted scroll-mt-24" id="why">
        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 why-grid grid grid-cols-1 lg:grid-cols-12">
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

            <div
              className="why-panel-flow"
              role="tablist"
              aria-label="Kernel checkpoint stages"
            >
              <svg
                className="why-flow-beam w-full max-w-full h-auto"
                aria-hidden="true"
                viewBox="0 0 1000 100"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="kernel-flow-gradient" x1="0" x2="1">
                    <stop offset="0%" stopColor="#1A73E8" />
                    <stop offset="36%" stopColor="#FBBC04" />
                    <stop offset="68%" stopColor="#EA4335" />
                    <stop offset="100%" stopColor="#34A853" />
                  </linearGradient>
                </defs>
                <path className="why-flow-beam-base" d="M75 50H925" />
                <path className="why-flow-beam-trace" d="M75 50H925" />
              </svg>
              {kernelStages.map((stage, index) => (
                <button
                  type="button"
                  className={`why-flow-step${highlightedStep === index ? " is-active" : ""}`}
                  key={stage.label}
                  id={`kernel-stage-tab-${index}`}
                  role="tab"
                  aria-selected={activeStep === index}
                  aria-controls="kernel-stage-detail"
                  tabIndex={activeStep === index ? 0 : -1}
                  ref={(element) => {
                    stageTabRefs.current[index] = element;
                  }}
                  onMouseEnter={() => setHoveredStep(index)}
                  onMouseLeave={() => setHoveredStep(null)}
                  onFocus={() => setHoveredStep(index)}
                  onBlur={() => setHoveredStep(null)}
                  onClick={() => setActiveStep(index)}
                  onKeyDown={(event) => {
                    let nextIndex: number | null = null;
                    if (event.key === "ArrowRight") {
                      nextIndex = (index + 1) % kernelStages.length;
                    } else if (event.key === "ArrowLeft") {
                      nextIndex = (index - 1 + kernelStages.length) % kernelStages.length;
                    } else if (event.key === "Home") {
                      nextIndex = 0;
                    } else if (event.key === "End") {
                      nextIndex = kernelStages.length - 1;
                    }

                    if (nextIndex !== null) {
                      event.preventDefault();
                      setActiveStep(nextIndex);
                      stageTabRefs.current[nextIndex]?.focus();
                    }
                  }}
                  style={{ "--step-color": stage.color } as CSSProperties}
                >
                  <span className="why-flow-step-index">
                    0{index + 1} · {stage.label}
                  </span>
                  <strong>{stage.title}</strong>
                </button>
              ))}
            </div>

            <div
              className="why-stage-detail"
              id="kernel-stage-detail"
              role="tabpanel"
              aria-labelledby={`kernel-stage-tab-${highlightedStep}`}
            >
              <div>
                <span className="why-stage-detail-kicker">
                  STAGE 0{highlightedStep + 1} · {kernelStages[highlightedStep].label}
                </span>
                <strong>{kernelStages[highlightedStep].mechanism}</strong>
                <p>{kernelStages[highlightedStep].detail}</p>
              </div>
              <span className="why-stage-detail-note">
                Reference mechanism · configured by host and policy
              </span>
            </div>
          </div>
        </div>
      </section>


      <section className="section section-muted scroll-mt-24" id="control-plane">
        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="section-heading">
            <span className="section-kicker">CONTROL PLANE &amp; OBSERVABILITY</span>
            <h2>LLM stream reliability, from node health to recovery.</h2>
            <p>
              Explore a browser-based sample cluster view of worker status,
              stream offsets, and recovery policy.
            </p>
          </div>
          <LiveControlPlaneWidget />
        </div>
      </section>



      <FailureLabWorkspace />

      <section className="section reference-topology-section scroll-mt-24" id="architecture">
        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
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
                const icons = [
                  <Zap key="daemon" size={17} />,
                  <Shield key="socket" size={17} />,
                  <Network key="transport" size={17} />,
                ];

                return (
                  <button
                    type="button"
                    className={`reference-topology-layer h-auto min-h-[88px] p-4 sm:p-5 flex items-start gap-3.5 text-left rounded-2xl border ${
                      architectureLayer === index ? "is-active" : ""
                    }`}
                    key={layer.title}
                    data-layer={index}
                    style={{ "--layer-accent": layer.color } as CSSProperties}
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
                      <strong className="leading-snug">{layer.title}</strong>
                      <small className="mt-1 leading-relaxed">
                        {layer.description}
                      </small>
                      <span className="reference-topology-tags">
                        {layer.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="reference-topology-diagram lg:col-span-7 h-full flex flex-col justify-between bg-[#0B1120] text-zinc-100 border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(15,23,42,0.14)]">
              <div className="reference-topology-header">
                <span className="reference-topology-label">
                  TRANSPORT TOPOLOGY
                </span>
                <span className="reference-topology-flow">
                  ILLUSTRATIVE FLOW
                </span>
              </div>

              <div className="reference-topology-node reference-node-client">
                <strong>Client AI Agent</strong>
                <span>Open Stream · Port 443</span>
              </div>

              <svg className="reference-topology-beam w-full max-w-full h-auto" aria-hidden="true" width="100%" height="42" viewBox="0 0 400 42" preserveAspectRatio="none">
                <path d="M200 0v42" />
                <circle cx="200" cy="0" r="3">
                  <animate attributeName="cy" values="0;42" dur="1.7s" repeatCount="indefinite" />
                </circle>
              </svg>

              <div
                className={`reference-topology-node reference-node-runtime ${
                  architectureLayer <= 1 ? "is-highlighted" : ""
                }`}
              >
                <div className="reference-topology-node-heading">
                  <strong>FaultPlane Session Runtime</strong>
                  <span className="reference-topology-state is-green">
                    RING BUFFER SYNCED · 0B DROPPED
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

              <svg className="reference-topology-split w-full max-w-full h-auto" aria-hidden="true" width="100%" height="60" viewBox="0 0 400 60" preserveAspectRatio="none">
                <path className="reference-topology-branch-primary" d="M200 0v14H95v46" />
                <path className="reference-topology-branch-standby" d="M200 0v14h105v46" />
                <circle className="reference-topology-handoff-dot" cx="0" cy="0" r="3">
                  <animateMotion dur="1.8s" repeatCount="indefinite" path="M200 2v12h105v42" />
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
                      STANDBY · ACTIVE 9.4ms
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
                <span>eBPF/XDP NIC Admission + Runaway Token Guard</span>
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
        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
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
            className="fp-shield-grid mt-7 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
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
              },
              {
                number: "02",
                title: "Rust Token-Runaway Cap",
                text: "Limits token spend and sheds GPU load before runaway loops exceed the configured budget.",
                badge: "RUST · RATE LIMIT",
                Icon: Zap,
                accent: "#34a853",
                iconBackground: "#ecfdf5",
              },
            ].map((capability) => (
              <article
                className="fp-feature-card fp-shield-card h-full flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border border-zinc-200/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_36px_rgba(15,23,42,0.05)]"
                key={capability.number}
              >
                <div className="shield-card-topline">
                  <span className="shield-card-index" style={{ color: capability.accent }}>
                    <span
                      className="shield-card-icon"
                      style={{ background: capability.iconBackground }}
                    >
                      <capability.Icon size={16} aria-hidden="true" />
                    </span>
                    {capability.number}
                  </span>
                  <span className="shield-card-badge">
                    {capability.badge}
                  </span>
                </div>
                <div className="shield-card-copy">
                  <h3>
                    {capability.title}
                  </h3>
                  <p>
                    {capability.text}
                  </p>
                </div>
                {capability.number === "01" ? (
                  <div
                    className="shield-telemetry-panel shield-telemetry-ingress"
                    role="group"
                    aria-label="Illustrative XDP policy telemetry"
                  >
                    <div className="shield-telemetry-summary">
                      <div>
                        <span className="shield-telemetry-eyebrow">SAMPLE KERNEL TELEMETRY</span>
                        <strong>NIC Ingress: <span>14.2k <small>req/s</small></span></strong>
                      </div>
                      <div className="shield-traffic-sparkline" aria-hidden="true">
                        {[34, 51, 42, 70, 57, 84, 63, 75, 48, 91, 67, 78].map((height, index) => (
                          <i key={index} style={{ height: `${height}%`, animationDelay: `${index * 45}ms` }} />
                        ))}
                      </div>
                    </div>
                    <div className="shield-telemetry-statuses">
                      <span className="shield-status-clean">
                        <i aria-hidden="true" />
                        CLEAN TRAFFIC PASSED
                      </span>
                      <span className="shield-status-dropped">
                        <i aria-hidden="true" />
                        FLOOD DROPPED AT XDP
                      </span>
                    </div>
                  </div>
                ) : (
                  <div
                    className="shield-telemetry-panel shield-telemetry-budget"
                    role="group"
                    aria-label="Illustrative configured spend cap"
                  >
                    <div className="shield-budget-heading">
                      <span className="shield-telemetry-eyebrow">SAMPLE POLICY METER</span>
                      <strong>Hourly Budget Cap: <span>$50.00 / hr</span></strong>
                    </div>
                    <div
                      className="shield-budget-meter"
                      role="img"
                      aria-label="Policy threshold visualization: 50 dollars per hour"
                    >
                      <div className="shield-budget-track">
                        <span />
                        <i />
                      </div>
                      <div className="shield-budget-scale">
                        <span>$0</span>
                        <strong>CAP · $50/hr</strong>
                      </div>
                    </div>
                    <span className="shield-status-armed">
                      <i aria-hidden="true" />
                      CIRCUIT BREAKER ARMED
                    </span>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div
            className="shield-commercial-bar rounded-2xl bg-gradient-to-r from-[#ECFDF5] via-[#F0FDF4] to-[#EFF6FF] border border-emerald-200/80 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="shield-commercial-copy">
              <span>SHIELD PRO · COMMERCIAL LICENSE</span>
              <p>
                FaultPlane Shield™ Pro starts at{" "}
                <strong>$299/mo</strong> plus <strong>$29/node</strong>.
                Confirm scope and terms before purchase.
              </p>
            </div>
            <a
              href="https://faultplane.vercel.app/signup?plan=shield-pro"
              className="button button-dark shield-commercial-cta relative z-20 cursor-pointer"
            >
              Request Commercial License <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <PricingRoadmap />

      <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
        <PolicyGenerator />
      </div>

      <section className="section scroll-mt-24" id="developers">
        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 developer-grid items-stretch">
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

          <CopyCommand
            className="code-panel"
            language="Go"
            command={`go build ./...
go test ./...
go run ./cmd/daemon`}
          />
        </div>
      </section>

      <section className="section section-muted scroll-mt-24" id="teams">
        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 teams-grid items-stretch">
          <div className="section-heading teams-editorial-card flex flex-col justify-between p-8 sm:p-10 rounded-3xl bg-white border border-zinc-200/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_36px_rgba(15,23,42,0.05)]">
            <div>
              <span className="section-kicker">FOR TEAMS</span>

              <h2>Build resilience into the runtime.</h2>

              <p>
                For teams operating long-running workloads, FaultPlane provides
                a foundation for explicit resilience policies, runtime
                enforcement, and operational visibility.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                className="rounded-full bg-[#1A73E8] hover:bg-[#1557B0] text-white text-sm font-semibold px-6 py-2.5 shadow-[0_4px_14px_rgba(26,115,232,0.28)] hover:-translate-y-0.5 transition-all"
                href="https://faultplane.vercel.app/signup"
              >
                Get Started Free →
              </Link>
              <Link
                className="rounded-full bg-zinc-50 hover:bg-zinc-100 border border-zinc-200/90 text-zinc-900 text-sm font-semibold px-4 py-2 transition-all flex items-center gap-2"
                href="/quickstart"
              >
                <span className="teams-quickstart-icon" aria-hidden="true">
                  <Terminal size={13} />
                </span>
                Quickstart CLI
              </Link>
            </div>
          </div>

          <div className="teams-capability-panel">
            <div className="teams-capability-header">
              <span>RUNTIME CAPABILITY MAP</span>
              <span className="teams-capability-status">
                <i aria-hidden="true" />
                DESIGN VIEW
              </span>
            </div>

            <div
              className="teams-capability-flow"
              role="img"
              aria-label="Illustrative runtime sequence: observe infrastructure signals, apply a resilience policy, and coordinate recovery."
            >
              <span className="teams-capability-stage is-blue">
                <i aria-hidden="true" />
                <Activity size={14} aria-hidden="true" />
                SIGNAL
              </span>
              <i aria-hidden="true" />
              <span className="teams-capability-stage is-amber">
                <i aria-hidden="true" />
                <Layers3 size={14} aria-hidden="true" />
                POLICY
              </span>
              <i aria-hidden="true" />
              <span className="teams-capability-stage is-green">
                <i aria-hidden="true" />
                <Check size={14} aria-hidden="true" />
                RECOVERY
              </span>
            </div>

            <div className="teams-capability-grid">
              <article className="teams-capability-card cursor-pointer">
                <span className="teams-capability-icon is-blue">
                  <Shield size={17} aria-hidden="true" />
                </span>
                <span className="teams-capability-number">01 / POLICY</span>
                <strong>Runtime resilience policies</strong>
                <small>Define responses for supported failure signals.</small>
              </article>
              <article className="teams-capability-card cursor-pointer">
                <span className="teams-capability-icon is-red">
                  <Activity size={17} aria-hidden="true" />
                </span>
                <span className="teams-capability-number">02 / SIGNALS</span>
                <strong>Infrastructure signal handling</strong>
                <small>Connect host and transport events to runtime behavior.</small>
              </article>
              <article className="teams-capability-card cursor-pointer">
                <span className="teams-capability-icon is-green">
                  <Network size={17} aria-hidden="true" />
                </span>
                <span className="teams-capability-number">03 / RECOVERY</span>
                <strong>Recovery and enforcement controls</strong>
                <small>Coordinate checkpoint and standby workflows.</small>
              </article>
              <article className="teams-capability-card cursor-pointer">
                <span className="teams-capability-icon is-amber">
                  <Zap size={17} aria-hidden="true" />
                </span>
                <span className="teams-capability-number">04 / VISIBILITY</span>
                <strong>Observable runtime behaviour</strong>
                <small>Review runtime events and recovery outcomes.</small>
              </article>
            </div>

            <Link className="teams-capability-cta" href="/architecture">
              Explore team capabilities
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section guides-resource-section scroll-mt-24">
        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
          <GuideCards />
        </div>
      </section>

      <EngineeringUpdates />

      <BottomConversionBanner />
      <QuickstartDock />

      <section className="section faq-section scroll-mt-24" id="faq">
        <div className="faq-layout container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside className="faq-sidebar lg:col-span-4 lg:sticky lg:top-28">
            <div className="faq-editorial-heading">
              <span className="section-kicker">FAQ</span>
              <h2>Session continuity, clearly explained.</h2>
              <p>
                Everything engineering teams ask before deploying FaultPlane
                on production GPU clusters.
              </p>
            </div>
            <div className="faq-support-card mt-6 p-5 rounded-2xl bg-[#FAFAFA] border border-zinc-200/80">
              <p>Need custom multi-cluster architecture review?</p>
              <a
                href="mailto:deveshchauhan00001@gmail.com?subject=FaultPlane%20Architecture%20Review"
                className="relative z-20 cursor-pointer"
              >
                Talk to Engineering <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </aside>
          <div className="faq-list lg:col-span-8 space-y-3.5">
            {faqEntries.map(({ number, question, answer }) => {
              const isOpen = expandedFaq === number;
              const answerId = `faq-answer-${number}`;

              return (
                <article
                  className={`faq-item${isOpen ? " is-open" : ""}`}
                  key={number}
                >
                  <h3 className="faq-question-heading">
                    <button
                      type="button"
                      className="faq-trigger relative z-20 cursor-pointer"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() =>
                        setExpandedFaq(isOpen ? null : number)
                      }
                    >
                      <span className="faq-number">{number}</span>
                      <span className="faq-question">{question}</span>
                      <span className="faq-toggle" aria-hidden="true">+</span>
                    </button>
                  </h3>
                  <div
                    className={`faq-answer${isOpen ? " is-open" : ""}`}
                    id={answerId}
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-answer-inner">
                      <p>{answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
