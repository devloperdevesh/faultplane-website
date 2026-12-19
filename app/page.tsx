"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import {
  Code2,
  Play,
  RotateCcw,
  Search,
} from "lucide-react";
import CopyCommand from "../components/CopyCommand";
import Footer from "../components/Footer";
import SpotlightCard from "../components/SpotlightCard";
import SiteNav from "../components/SiteNav";

type ProductVisualKind = "core" | "traffic" | "shield" | "inferguard";

const products = [
  {
    name: "FaultPlane Core Runtime",
    tier: "Open Source · Free",
    title: "A recovery layer for supported AI agent workloads.",
    description:
      "Route compatible requests through a local proxy and resume supported sessions from the latest verified checkpoint.",
    action: "Get Started Free",
    href: "https://faultplane.vercel.app/",
    visual: "core",
    theme: "dark",
  },
  {
    name: "FaultPlane Traffic Mesh",
    tier: "Open Source / Pro",
    title: "Prevent sudden traffic spikes from crashing your AI product.",
    description:
      "Automatically smooths out heavy user surges and isolates slow services so every customer gets a fast response.",
    action: "Explore Traffic Mesh",
    href: "https://github.com/FaultPlane/FaultPlane",
    visual: "traffic",
    theme: "light",
  },
  {
    name: "FaultPlane Shield™",
    tier: "Pro & Enterprise",
    title: "Stop runaway agent loops and lock down private company data.",
    description:
      "Protects your budget with automatic hourly spending limits and keeps sensitive data inside your private network.",
    action: "Explore Shield™",
    href: "https://app.faultplane.io/pro",
    visual: "shield",
    theme: "light",
  },
  {
    name: "FaultPlane InferGuard™",
    tier: "Commercial · GPU Fleet",
    title: "Recover interrupted AI workloads when cloud GPUs shut down.",
    description:
      "Saves expensive compute bills by moving active tasks onto healthy servers without losing hours of progress.",
    action: "Schedule Architecture Call →",
    href: "/contact",
    visual: "inferguard",
    theme: "dark",
  },
] as const;

function ProductVisual({
  kind,
  dark,
}: {
  kind: ProductVisualKind;
  dark: boolean;
}) {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const titleId = `product-visual-${kind}-title`;
  const descriptionId = `product-visual-${kind}-description`;
  const blue = dark ? "#60A5FA" : "#1A73E8";
  const green = dark ? "#34D399" : "#188038";
  const red = dark ? "#F87171" : "#D93025";
  const text = dark ? "#F8FAFC" : "#1E293B";
  const node = dark ? "#162238" : "#FFFFFF";
  const surface = dark ? "#090D16" : "#F8FAFC";

  useEffect(() => {
    const compactViewport = window.matchMedia("(max-width: 640px)");
    const updateViewport = () => setIsCompact(compactViewport.matches);
    updateViewport();
    compactViewport.addEventListener("change", updateViewport);

    return () => compactViewport.removeEventListener("change", updateViewport);
  }, []);

  return (
    <svg
      aria-labelledby={`${titleId} ${descriptionId}`}
      className="product-suite-flow-diagram block h-auto w-full"
      data-active-node={activeNode ?? "none"}
      role="img"
      viewBox={kind === "core" && isCompact ? "0 0 280 330" : "0 0 640 200"}
    >
      <title id={titleId}>
        {kind === "core"
          ? "Illustrative supported-session recovery flow"
          : kind === "traffic"
            ? "Traffic protection"
            : kind === "shield"
              ? "Spending and privacy protection"
              : "GPU workload recovery"}
      </title>
      <desc id={descriptionId}>
        {kind === "core"
          ? "A supported agent session can resume from a verified checkpoint on a configured healthy standby."
          : kind === "traffic"
            ? "Requests are smoothed during a traffic spike so healthy workers can keep responding."
            : kind === "shield"
              ? "Incoming requests are checked against spending limits and privacy rules before entering the workspace."
              : "An interrupted task saves progress and resumes on a backup server."}
      </desc>
      <defs>
        {kind === "core" && (
          <>
            <pattern
              height="20"
              id="product-core-dot-grid"
              patternUnits="userSpaceOnUse"
              width="20"
            >
              <circle cx="1" cy="1" fill="#FFFFFF" fillOpacity=".42" r=".8" />
            </pattern>
            <radialGradient id="product-core-grid-fade">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <mask id="product-core-grid-mask">
              <rect
                fill="url(#product-core-grid-fade)"
                height={isCompact ? "330" : "200"}
                width={isCompact ? "280" : "640"}
              />
            </mask>
            <radialGradient id="product-core-aurora-blue">
              <stop offset="0%" stopColor="#1A73E8" stopOpacity=".22" />
              <stop offset="100%" stopColor="#1A73E8" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="product-core-aurora-rose">
              <stop offset="0%" stopColor="#F43F5E" stopOpacity=".15" />
              <stop offset="100%" stopColor="#F43F5E" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="product-core-aurora-emerald">
              <stop offset="0%" stopColor="#10B981" stopOpacity=".19" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="product-core-node-glass" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".09" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity=".02" />
            </linearGradient>
            <linearGradient
              id="product-core-flow-gradient"
              gradientUnits="userSpaceOnUse"
              x1={isCompact ? "140" : "170"}
              x2={isCompact ? "206" : "445"}
              y1={isCompact ? "84" : "100"}
              y2={isCompact ? "242" : "145"}
            >
              <stop offset="0%" stopColor="#60A5FA" stopOpacity=".12" />
              <stop offset="48%" stopColor="#93C5FD" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </>
        )}
        {(["blue", "green", "red"] as const).map((tone) => (
          <marker
            id={`product-arrow-${kind}-${tone}`}
            key={tone}
            markerHeight="8"
            markerWidth="8"
            orient="auto"
            refX="7"
            refY="4"
            viewBox="0 0 8 8"
          >
            <path
              d="M0 0L8 4L0 8Z"
              fill={tone === "blue" ? blue : tone === "green" ? green : red}
            />
          </marker>
        ))}
      </defs>
      <rect
        fill={surface}
        height={kind === "core" && isCompact ? "330" : "200"}
        rx="18"
        width={kind === "core" && isCompact ? "280" : "640"}
      />

      {kind === "core" && !isCompact && (
        <>
          <ellipse
            className="product-suite-aurora product-suite-aurora-blue"
            cx={isCompact ? "140" : "285"}
            cy={isCompact ? "145" : "89"}
            fill="url(#product-core-aurora-blue)"
            rx={isCompact ? "160" : "285"}
            ry={isCompact ? "190" : "112"}
          />
          <ellipse
            className="product-suite-aurora product-suite-aurora-rose"
            cx={isCompact ? "214" : "530"}
            cy={isCompact ? "242" : "54"}
            fill="url(#product-core-aurora-rose)"
            rx={isCompact ? "96" : "155"}
            ry={isCompact ? "94" : "82"}
          />
          <ellipse
            className="product-suite-aurora product-suite-aurora-emerald"
            cx={isCompact ? "206" : "525"}
            cy={isCompact ? "252" : "148"}
            fill="url(#product-core-aurora-emerald)"
            rx={isCompact ? "104" : "170"}
            ry={isCompact ? "94" : "88"}
          />
          <rect
            className="product-suite-dot-grid"
            fill="url(#product-core-dot-grid)"
            height={isCompact ? "330" : "200"}
            mask="url(#product-core-grid-mask)"
            width={isCompact ? "280" : "640"}
          />
          <path
            className="product-suite-core-path product-suite-core-path-blue"
            d="M170 100 C188 100 197 100 215 100"
            stroke={blue}
            strokeWidth="1.5"
          />
          <path
            className="product-suite-core-path product-suite-core-path-failed"
            d="M365 100 C405 100 412 55 445 55"
            stroke={red}
            strokeDasharray="4 7"
            strokeWidth="1.5"
          />
          <path
            className="product-suite-core-path product-suite-core-path-healthy"
            d="M365 100 C405 100 412 145 445 145"
            stroke={green}
            strokeWidth="1.5"
          />
          <path
            className="product-suite-core-beam product-suite-core-beam-blue"
            d="M170 100 C188 100 197 100 215 100"
            stroke="url(#product-core-flow-gradient)"
            strokeWidth="2"
          />
          <path
            className="product-suite-core-beam product-suite-core-beam-healthy"
            d="M365 100 C405 100 412 145 445 145"
            stroke="url(#product-core-flow-gradient)"
            strokeWidth="2"
          />
          <circle
            aria-hidden="true"
            className="product-suite-data-packet product-suite-data-packet-blue"
            r="2.5"
          >
            <animateMotion
              dur="1.35s"
              path="M170 100 C188 100 197 100 215 100"
              repeatCount="indefinite"
            />
          </circle>
          <circle
            aria-hidden="true"
            className="product-suite-data-packet product-suite-data-packet-green"
            r="3"
          >
            <animateMotion
              begin="1.35s"
              dur="1.8s"
              path="M365 100 C405 100 412 145 445 145"
              repeatCount="indefinite"
            />
          </circle>
          <g
            aria-label="Live AI Agent"
            className="product-suite-core-node"
            data-node="agent"
            onBlur={() => setActiveNode(null)}
            onFocus={() => setActiveNode("agent")}
            onMouseEnter={() => setActiveNode("agent")}
            onMouseLeave={() => setActiveNode(null)}
            tabIndex={0}
          >
            <rect height="58" rx="16" width="150" x="20" y="71" />
            <path d="M36 72 H154" />
            <circle className="product-suite-node-dot-blue" cx="40" cy="100" r="4" />
            <text fill={text} fontSize="14.5" fontWeight="600" x="55" y="105">Live AI Agent</text>
          </g>
          <g
            aria-label="Progress Saved"
            className="product-suite-core-node"
            data-node="progress"
            onBlur={() => setActiveNode(null)}
            onFocus={() => setActiveNode("progress")}
            onMouseEnter={() => setActiveNode("progress")}
            onMouseLeave={() => setActiveNode(null)}
            tabIndex={0}
          >
            <rect height="58" rx="16" width="150" x="215" y="71" />
            <path d="M231 72 H349" />
            <circle className="product-suite-node-dot-blue" cx="235" cy="100" r="4" />
            <text fill={text} fontSize="14.5" fontWeight="600" x="250" y="105">Progress Saved</text>
          </g>
          <g
            aria-label="Failed Server"
            className="product-suite-core-node product-suite-core-node-failed"
            data-node="failed"
            onBlur={() => setActiveNode(null)}
            onFocus={() => setActiveNode("failed")}
            onMouseEnter={() => setActiveNode("failed")}
            onMouseLeave={() => setActiveNode(null)}
            tabIndex={0}
          >
            <rect height="58" rx="16" width="155" x="445" y="26" />
            <path d="M461 27 H584" />
            <circle className="product-suite-node-dot-red" cx="465" cy="55" r="4" />
            <text fill={text} fontSize="14.5" fontWeight="600" x="480" y="60">Failed Server</text>
          </g>
          <g
            aria-label="Healthy Standby"
            className="product-suite-core-node product-suite-core-node-healthy"
            data-node="healthy"
            onBlur={() => setActiveNode(null)}
            onFocus={() => setActiveNode("healthy")}
            onMouseEnter={() => setActiveNode("healthy")}
            onMouseLeave={() => setActiveNode(null)}
            tabIndex={0}
          >
            <rect height="58" rx="16" width="155" x="445" y="116" />
            <path d="M461 117 H584" />
            <circle className="product-suite-node-dot-green" cx="465" cy="145" r="4" />
            <text fill={text} fontSize="14.5" fontWeight="600" x="480" y="150">Healthy Standby</text>
          </g>
        </>
      )}

      {kind === "core" && isCompact && (
        <>
          <path
            className="product-suite-core-path product-suite-core-path-blue"
            d="M140 84 C140 96 140 106 140 118"
            stroke={blue}
            strokeWidth="1.5"
          />
          <path
            className="product-suite-core-path product-suite-core-path-failed"
            d="M140 182 C140 212 74 208 74 242"
            stroke={red}
            strokeDasharray="4 7"
            strokeWidth="1.5"
          />
          <path
            className="product-suite-core-path product-suite-core-path-healthy"
            d="M140 182 C140 212 206 208 206 242"
            stroke={green}
            strokeWidth="1.5"
          />
          <path
            className="product-suite-core-beam product-suite-core-beam-blue"
            d="M140 84 C140 96 140 106 140 118"
            stroke="url(#product-core-flow-gradient)"
            strokeWidth="2"
          />
          <path
            className="product-suite-core-beam product-suite-core-beam-healthy"
            d="M140 182 C140 212 206 208 206 242"
            stroke="url(#product-core-flow-gradient)"
            strokeWidth="2"
          />
          <circle
            aria-hidden="true"
            className="product-suite-data-packet product-suite-data-packet-blue"
            r="2.5"
          >
            <animateMotion
              dur="1.1s"
              path="M140 84 C140 96 140 106 140 118"
              repeatCount="indefinite"
            />
          </circle>
          <circle
            aria-hidden="true"
            className="product-suite-data-packet product-suite-data-packet-green"
            r="2.5"
          >
            <animateMotion
              begin="1.1s"
              dur="1.5s"
              path="M140 182 C140 212 206 208 206 242"
              repeatCount="indefinite"
            />
          </circle>
          <g
            aria-label="Live AI Agent"
            className="product-suite-core-node"
            data-node="agent"
            onBlur={() => setActiveNode(null)}
            onFocus={() => setActiveNode("agent")}
            onMouseEnter={() => setActiveNode("agent")}
            onMouseLeave={() => setActiveNode(null)}
            tabIndex={0}
          >
            <rect height="64" rx="16" width="248" x="16" y="20" />
            <path d="M32 21 H248" />
            <circle className="product-suite-node-dot-blue" cx="38" cy="52" r="4" />
            <text fill={text} fontSize="15" fontWeight="600" x="53" y="57">Live AI Agent</text>
          </g>
          <g
            aria-label="Progress Saved"
            className="product-suite-core-node"
            data-node="progress"
            onBlur={() => setActiveNode(null)}
            onFocus={() => setActiveNode("progress")}
            onMouseEnter={() => setActiveNode("progress")}
            onMouseLeave={() => setActiveNode(null)}
            tabIndex={0}
          >
            <rect height="64" rx="16" width="248" x="16" y="118" />
            <path d="M32 119 H248" />
            <circle className="product-suite-node-dot-blue" cx="38" cy="150" r="4" />
            <text fill={text} fontSize="15" fontWeight="600" x="53" y="155">Progress Saved</text>
          </g>
          <g
            aria-label="Failed Server"
            className="product-suite-core-node product-suite-core-node-failed"
            data-node="failed"
            onBlur={() => setActiveNode(null)}
            onFocus={() => setActiveNode("failed")}
            onMouseEnter={() => setActiveNode("failed")}
            onMouseLeave={() => setActiveNode(null)}
            tabIndex={0}
          >
            <rect height="68" rx="16" width="116" x="16" y="242" />
            <path d="M28 243 H120" />
            <circle className="product-suite-node-dot-red" cx="29" cy="276" r="3.5" />
            <text fill={text} fontSize="10.5" fontWeight="600" x="41" y="280">Failed Server</text>
          </g>
          <g
            aria-label="Healthy Standby"
            className="product-suite-core-node product-suite-core-node-healthy"
            data-node="healthy"
            onBlur={() => setActiveNode(null)}
            onFocus={() => setActiveNode("healthy")}
            onMouseEnter={() => setActiveNode("healthy")}
            onMouseLeave={() => setActiveNode(null)}
            tabIndex={0}
          >
            <rect height="68" rx="16" width="116" x="148" y="242" />
            <path d="M160 243 H252" />
            <circle className="product-suite-node-dot-green" cx="161" cy="276" r="3.5" />
            <text fill={text} fontSize="9.5" fontWeight="600" x="173" y="280">Healthy Standby</text>
          </g>
        </>
      )}

      {kind === "traffic" && (
        <>
          <path
            className="product-suite-flow-path product-suite-flow-path-blue"
            d="M180 100H230"
            markerEnd={`url(#product-arrow-${kind}-blue)`}
            stroke={blue}
            strokeWidth="3"
          />
          <path
            className="product-suite-flow-path product-suite-flow-path-green"
            d="M410 100H460"
            markerEnd={`url(#product-arrow-${kind}-green)`}
            stroke={green}
            strokeWidth="3"
          />
          <rect fill={dark ? "#382B1D" : "#FFF7ED"} height="64" rx="15" stroke={dark ? "#FBBF24" : "#D97706"} strokeOpacity=".75" width="160" x="20" y="68" />
          <rect fill={dark ? "#172B48" : "#EFF6FF"} height="64" rx="15" stroke={blue} strokeOpacity=".75" width="180" x="230" y="68" />
          <rect fill={dark ? "#12372F" : "#ECFDF3"} height="64" rx="15" stroke={green} strokeOpacity=".75" width="160" x="460" y="68" />
          <text fill={text} fontSize="19" fontWeight="600" textAnchor="middle" x="100" y="106">Traffic Spike</text>
          <text fill={text} fontSize="19" fontWeight="600" textAnchor="middle" x="320" y="106">Smart Load Shield</text>
          <text fill={text} fontSize="15" fontWeight="600" textAnchor="middle" x="540" y="106">Healthy Workers</text>
        </>
      )}

      {kind === "shield" && (
        <>
          <path
            className="product-suite-flow-path product-suite-flow-path-blue"
            d="M175 110H225"
            markerEnd={`url(#product-arrow-${kind}-blue)`}
            stroke={blue}
            strokeWidth="3"
          />
          <path
            className="product-suite-flow-path product-suite-flow-path-green"
            d="M415 110H465"
            markerEnd={`url(#product-arrow-${kind}-green)`}
            stroke={green}
            strokeWidth="3"
          />
          <rect fill={node} height="62" rx="15" stroke={blue} strokeOpacity=".55" width="160" x="15" y="79" />
          <rect fill={node} height="62" rx="15" stroke={green} strokeOpacity=".7" width="190" x="225" y="79" />
          <rect fill={node} height="62" rx="15" stroke={green} strokeOpacity=".55" width="160" x="465" y="79" />
          <rect fill={dark ? "#20324F" : "#EFF6FF"} height="28" rx="14" stroke={blue} strokeOpacity=".35" width="142" x="249" y="32" />
          <text fill={blue} fontSize="15" fontWeight="700" textAnchor="middle" x="320" y="51">Hourly Spend Cap</text>
          <text fill={text} fontSize="17" fontWeight="600" textAnchor="middle" x="95" y="115">Inbound Requests</text>
          <text fill={text} fontSize="14" fontWeight="600" textAnchor="middle" x="320" y="115">Spend &amp; Privacy Guard ✓</text>
          <text fill={text} fontSize="16" fontWeight="600" textAnchor="middle" x="545" y="115">Protected Workspace</text>
        </>
      )}

      {kind === "inferguard" && (
        <>
          <path
            className="product-suite-flow-path product-suite-flow-path-blue"
            d="M190 100H232"
            markerEnd={`url(#product-arrow-${kind}-blue)`}
            stroke={blue}
            strokeWidth="3"
          />
          <path
            className="product-suite-flow-path product-suite-flow-path-green"
            d="M408 100H450"
            markerEnd={`url(#product-arrow-${kind}-green)`}
            stroke={green}
            strokeWidth="3"
          />
          <rect fill={dark ? "#382B1D" : "#FFF7ED"} height="64" rx="15" stroke={dark ? "#FBBF24" : "#D97706"} strokeOpacity=".75" width="172" x="18" y="68" />
          <rect fill={dark ? "#172B48" : "#EFF6FF"} height="64" rx="15" stroke={blue} strokeOpacity=".75" width="176" x="232" y="68" />
          <rect fill={dark ? "#12372F" : "#ECFDF3"} height="64" rx="15" stroke={green} strokeOpacity=".75" width="172" x="450" y="68" />
          <text fill={text} fontSize="15" fontWeight="600" textAnchor="middle" x="104" y="106">Interrupted Task</text>
          <text fill={text} fontSize="15" fontWeight="600" textAnchor="middle" x="320" y="106">Progress Saved</text>
          <text fill={text} fontSize="14" fontWeight="600" textAnchor="middle" x="536" y="106">Resumed on Backup</text>
        </>
      )}
    </svg>
  );
}

const recoveryStages = [
  "Agent starts",
  "Worker unavailable",
  "Restore checkpoint",
  "Resume execution",
];

const recoveryOutput = [
  "Streaming tokens...",
  "Worker-01 SIGKILL detected",
  "Checkpoint offset verified",
  "Resumed on Worker-02 · 0 tokens lost",
];

const quickstartSteps = [
  {
    label: "STEP 01 — INSTALL",
    title: "Install",
    description: "Install the local FaultPlane runtime.",
  },
  {
    label: "STEP 02 — CONNECT",
    title: "Connect",
    description: "Point your compatible client to the local proxy.",
  },
  {
    label: "STEP 03 — VERIFY",
    title: "Verify",
    description:
      "Check runtime health, then run the recovery simulator from the FaultPlane repository root.",
  },
];

const heroIntegrations = [
  {
    name: "OpenAI",
    icon: "/stack-logos/openai.svg",
    href: "https://developers.openai.com/api/docs",
  },
  {
    name: "Anthropic",
    icon: "/stack-logos/anthropic-mark.svg",
    href: "https://platform.claude.com/docs/en/home",
  },
  {
    name: "LangGraph",
    icon: "/stack-logos/langgraph-mark.svg",
    href: "https://docs.langchain.com/oss/python/langgraph/overview",
  },
  {
    name: "Claude Code",
    icon: "/stack-logos/claude.svg",
    href: "https://code.claude.com/docs/en/overview",
  },
  {
    name: "Cursor",
    icon: "/stack-logos/cursor.svg",
    href: "https://cursor.com/",
  },
  {
    name: "vLLM",
    icon: "/stack-logos/vllm-mark.svg",
    href: "https://docs.vllm.ai/en/stable/",
  },
];

const useCases = [
  {
    title: "Coding Agents",
    description: (
      <>
        Never lose <strong>multi-file code generation</strong> when an API
        times out or a worker drops.
      </>
    ),
    Icon: Code2,
    color: "#6366F1",
  },
  {
    title: "Research Agents",
    description: (
      <>
        Preserve completed search steps and long-context answers{" "}
        <strong>without restarting from zero</strong>.
      </>
    ),
    Icon: Search,
    color: "#0EA5E9",
  },
] as const;

const faqItems = [
  {
    question: "What does FaultPlane save when a server fails?",
    answerText:
      "It preserves acknowledged response stream progress and active session state—so your AI agent resumes from where it stopped instead of restarting from zero.",
    answer: (
      <>
        It preserves{" "}
        <span className="font-semibold text-slate-900">
          acknowledged response stream progress
        </span>{" "}
        and active session state—so your AI agent{" "}
        <span className="font-semibold text-[#1A73E8]">
          resumes from where it stopped
        </span>{" "}
        instead of restarting from zero.
      </>
    ),
  },
  {
    question: "Does recovery repeat payments or database writes?",
    answerText:
      "No. FaultPlane only resumes active response streams—external tool actions still rely on your application's idempotency keys so side effects never run twice.",
    answer: (
      <>
        <span className="font-semibold text-slate-900">No.</span>{" "}
        FaultPlane only resumes active response streams—external tool actions
        still rely on{" "}
        <span className="font-semibold text-[#1A73E8]">
          your application&apos;s idempotency keys
        </span>{" "}
        so side effects never run twice.
      </>
    ),
  },
  {
    question: "Which AI tools and servers are supported?",
    answerText:
      "Works with any OpenAI-compatible client (OpenAI, Anthropic, LangGraph, Claude Code) across Linux, macOS, and Windows via a 1-line base_url swap.",
    answer: (
      <>
        Works with any{" "}
        <span className="font-semibold text-slate-900">
          OpenAI-compatible client
        </span>{" "}
        (OpenAI, Anthropic, LangGraph, Claude Code) across Linux, macOS, and
        Windows via a{" "}
        <span className="font-semibold text-[#1A73E8]">
          1-line base_url swap
        </span>
        .
      </>
    ),
  },
];

const siteUrl = "https://faultplane.io";
const pageStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      "@id": `${siteUrl}/#quickstart-howto`,
      name: "Install, connect, and verify FaultPlane",
      isPartOf: { "@id": `${siteUrl}/#website` },
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Install FaultPlane runtime",
          text: "Install FaultPlane runtime",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Connect an OpenAI-compatible client",
          text: "Point OpenAI-compatible client base_url to localhost:9090/v1",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Verify the recovery setup",
          text: "Verify health and run local recovery simulator",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: faqItems.map(({ question, answerText }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answerText,
        },
      })),
    },
  ],
};

function FaqAccordionItem({
  item,
}: {
  item: (typeof faqItems)[number];
}) {
  return (
    <details className="fp-faq-item rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] sm:p-6">
      <summary className="fp-faq-trigger">
        <h3 className="m-0">{item.question}</h3>
        <span aria-hidden="true" className="fp-faq-toggle">
          +
        </span>
      </summary>
      <div className="fp-faq-panel">
        <div className="min-h-0 overflow-hidden">
          <p className="mb-0 mt-3 text-sm leading-6 text-zinc-600">
            {item.answer}
          </p>
        </div>
      </div>
    </details>
  );
}

export default function Home() {
  const [recoveryStep, setRecoveryStep] = useState(0);
  const [activeQuickstartStep, setActiveQuickstartStep] = useState(0);
  const [installPlatform, setInstallPlatform] = useState<"unix" | "windows">(
    "unix",
  );
  const isPlaying = recoveryStep > 0 && recoveryStep < recoveryStages.length;

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setTimeout(() => {
      setRecoveryStep((step) => step + 1);
    }, 1100);

    return () => window.clearTimeout(timer);
  }, [isPlaying, recoveryStep]);

  function playRecovery() {
    setRecoveryStep(1);
  }

  function resetRecovery() {
    setRecoveryStep(0);
  }

  return (
    <main className="landing-page min-h-screen w-full overflow-x-clip bg-white text-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <aside className="fp-announcement-bar" aria-label="Site announcement">
        <div className="fp-announcement-inner">
          <div className="fp-announcement-message">
            <span className="fp-announcement-badge">NEW</span>
            <p>Reliable Execution for Long-Running AI Agents</p>
          </div>
          <a className="fp-announcement-link" href="#how-it-works">
            Explore the platform <span aria-hidden="true">→</span>
          </a>
        </div>
      </aside>
      <SiteNav />

      <section
        className="fp-home-hero relative overflow-hidden border-b border-slate-200"
      >
        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col items-center gap-10 px-5 pb-10 pt-12 text-center sm:px-8 sm:pb-12 sm:pt-16 lg:px-10 lg:pt-20">
          <div className="max-w-[820px]">
            <p className="fp-home-hero-eyebrow">
              <span
                aria-hidden="true"
                className="mr-2 h-2 w-2 shrink-0 rounded-full bg-[#1A73E8] animate-pulse"
              />
              Crash Recovery for Coding &amp; Research Agents
            </p>
            <h1 className="fp-home-hero-title mx-auto max-w-[820px] font-sans text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-[62px]">
              <span className="font-bold tracking-[-0.03em] text-slate-950">
                Keep AI Agents Running
              </span>
              <br className="hidden sm:block" />{" "}
              <span className="font-bold tracking-[-0.03em] not-italic font-sans bg-gradient-to-r from-[#1A73E8] via-[#2563EB] to-[#6366F1] bg-clip-text text-transparent">
                Through Server Failures.
              </span>
            </h1>
            <p className="fp-home-hero-copy mx-auto mt-6 max-w-[680px] text-base leading-7 sm:text-lg sm:leading-8">
              Save progress as your AI agent works. When a server or API fails
              mid-task, FaultPlane resumes on a healthy worker—<span className="font-semibold text-slate-900">without rewriting your code.</span>
            </p>
            <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <a
                className="fp-home-cta-primary fp-hero-primary-cta group w-full shadow-[0_10px_25px_-6px_rgba(26,115,232,0.45)] active:scale-[0.98] sm:w-auto"
                href="https://faultplane.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Started Free{" "}
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                className="fp-hero-secondary-cta w-full rounded-full border border-slate-200/90 bg-white/85 px-6 py-3 text-slate-900 shadow-sm backdrop-blur-md transition-all hover:bg-white hover:shadow-md sm:w-auto"
                href="#quickstart"
              >
                Run Locally
              </a>
            </div>
          </div>
          <div
            className="fp-hero-logo-strip w-full text-slate-700"
            id="integrations"
          >
            <p className="text-slate-700">Works out of the box with:</p>
            <div className="fp-hero-marquee">
              <div className="fp-hero-marquee-track">
                <div className="fp-hero-marquee-group">
                  {heroIntegrations.map(({ name, icon, href }) => (
                    <a
                      className="fp-hero-brand text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:text-slate-950"
                      href={href}
                      key={name}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Image
                        alt=""
                        className="fp-hero-brand-icon"
                        height={22}
                        src={icon}
                        width={22}
                      />
                      <span>{name}</span>
                    </a>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="fp-hero-marquee-group"
                >
                  {heroIntegrations.map(({ name, icon, href }) => (
                    <a
                      className="fp-hero-brand text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:text-slate-950"
                      href={href}
                      key={name}
                      rel="noopener noreferrer"
                      tabIndex={-1}
                      target="_blank"
                    >
                      <Image
                        alt=""
                        className="fp-hero-brand-icon"
                        height={22}
                        src={icon}
                        width={22}
                      />
                      <span>{name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="fp-recovery-section scroll-mt-24 bg-[#0B1020] py-16 text-white"
        id="demo"
        aria-labelledby="interactive-demo-heading"
      >
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-6 max-w-3xl text-center">
            <h2
              className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-white sm:text-5xl"
              id="interactive-demo-heading"
            >
              Real Recovery. Verified Results.
            </h2>
            <p className="mb-0 mt-4 text-sm leading-6 text-slate-300 sm:text-base">
              See a worker failure, checkpoint restoration, and agent recovery
              in a local simulation. Review reproducible tests and benchmark
              methodology.
            </p>
          </div>

          <div
            className={`fp-recovery-card fp-recovery-shell rounded-2xl border border-white/10 bg-[#0B101B]/90 p-6 shadow-2xl backdrop-blur-xl${isPlaying ? " is-playing" : ""}`}
            aria-busy={isPlaying}
          >
            <span className="fp-dark-horizon-light" aria-hidden="true" />
            <svg
              aria-hidden="true"
              className="fp-recovery-packet-flow"
              focusable="false"
              preserveAspectRatio="none"
              viewBox="0 0 1000 8"
            >
              <path className="fp-recovery-packet-track" d="M0 4H1000" />
              <circle className="fp-recovery-packet fp-recovery-packet-blue" r="2.5">
                <animateMotion
                  dur="3.2s"
                  path="M0 4H1000"
                  repeatCount="indefinite"
                />
              </circle>
              <circle className="fp-recovery-packet fp-recovery-packet-green" r="2">
                <animateMotion
                  begin="1.6s"
                  dur="3.8s"
                  path="M0 4H1000"
                  repeatCount="indefinite"
                />
              </circle>
            </svg>
            <div className="fp-recovery-header flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <ol
                className="fp-recovery-steps"
                aria-label="Recovery demonstration steps"
              >
                {recoveryStages.map((stage, index) => {
                  const activeStage = Math.min(
                    Math.max(recoveryStep - 1, 0),
                    recoveryStages.length - 1,
                  );
                  const isComplete = index < activeStage;
                  const isActive = index === activeStage;

                  return (
                    <li
                      className={`fp-recovery-step${isActive ? " is-active" : ""}${isComplete ? " is-complete" : ""}`}
                      key={stage}
                      aria-current={isActive ? "step" : undefined}
                    >
                      <span className="fp-recovery-step-number">
                        {isComplete ? "✓" : `0${index + 1}`}
                      </span>
                      <span>{stage}</span>
                    </li>
                  );
                })}
              </ol>
              <div className="fp-recovery-actions flex shrink-0 items-center gap-2">
                <button
                  className="fp-home-cta-primary disabled:cursor-wait disabled:opacity-70"
                  type="button"
                  aria-pressed={isPlaying}
                  onClick={playRecovery}
                  disabled={isPlaying}
                >
                  <Play size={15} aria-hidden="true" fill="currentColor" />
                  {isPlaying ? "Recovering..." : "Play Recovery"}
                </button>
                <button
                  className="fp-home-cta-secondary"
                  type="button"
                  onClick={resetRecovery}
                  disabled={recoveryStep === 0 && !isPlaying}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>

            <div className="fp-recovery-grid mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="fp-recovery-code-panel fp-recovery-terminal">
                <div className="fp-recovery-panel-heading">
                  <span>OpenAI / LangGraph client</span>
                  <span>Python</span>
                </div>
                <pre><code>{`from openai import OpenAI
client = OpenAI(
    base_url="http://localhost:9090/v1",
)
response = client.chat.completions.create(
    model="gpt-4o",
    stream=True,
)`}</code></pre>
              </div>

              <div className="fp-recovery-code-panel fp-recovery-terminal fp-recovery-output-panel">
                <div className="fp-recovery-panel-heading">
                  <span>Live Recovery Output</span>
                  <span>LIVE</span>
                </div>
                <div className="fp-recovery-log" role="log" aria-live="polite">
                  {recoveryOutput.map((line, index) => {
                    const isComplete =
                      recoveryStep === recoveryStages.length ||
                      index < recoveryStep - 1;
                    const isActive =
                      isPlaying && index === recoveryStep - 1;

                    return (
                      <p
                        className={`fp-recovery-log-line${isActive ? " is-active" : ""}${isComplete ? " is-complete" : ""}`}
                        key={line}
                      >
                        <span className="fp-recovery-log-number">
                          [{String(index + 1).padStart(2, "0")}]
                        </span>
                        <span>{line}</span>
                      </p>
                    );
                  })}
                </div>
                <div
                  className={`fp-recovery-outcome fp-recovery-status-pill${recoveryStep === recoveryStages.length ? " is-recovered" : ""}`}
                  role="status"
                  aria-live="polite"
                >
                  <span>SIMULATION STATUS:</span>
                  <strong>
                    {recoveryStep === recoveryStages.length
                      ? "RECOVERED"
                      : isPlaying
                        ? "RECOVERING"
                        : "Ready to play"}
                  </strong>
                </div>
              </div>
            </div>

            <div className="fp-recovery-action-bar">
              <div className="fp-recovery-proof-links">
                <a href="https://github.com/FaultPlane/FaultPlane/tree/main/data-plane/agent_sim" target="_blank" rel="noopener noreferrer">
                  Explore simulator tests <span aria-hidden="true">↗</span>
                </a>
                <a href="https://github.com/FaultPlane/FaultPlane/blob/main/BENCHMARK_METHODOLOGY.md" target="_blank" rel="noopener noreferrer">
                  Review benchmark methodology <span aria-hidden="true">↗</span>
                </a>
              </div>
              <a className="fp-recovery-sim-note" href="#quickstart">
                Want to verify this on your own machine? Run the local simulator
                in 10 seconds →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="fp-why-faultplane-section fp-why-how-section border-y border-slate-200/60 bg-slate-50/70 py-20"
        id="why-faultplane"
        aria-labelledby="why-faultplane-heading"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="fp-why-showcase mx-auto max-w-6xl">
            <div className="relative z-10 mx-auto max-w-3xl text-center">
              <h2
                className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl"
                id="why-faultplane-heading"
              >
                Why FaultPlane?
              </h2>
              <p className="mx-auto mb-0 mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
                Recover interrupted OpenAI, Anthropic, and LangGraph workloads with
                a{" "}
                <code className="fp-base-url-pill font-semibold text-[#1A73E8]">
                  1-line base_url swap
                </code>
                —no proprietary workflow SDKs or code rewrites.
              </p>
            </div>
          </div>
          <div
            className="fp-how-it-works-block mt-10 scroll-mt-24"
            id="how-it-works"
            aria-labelledby="how-it-works-heading"
          >
            <h2
              className="mb-7 text-center text-2xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-3xl"
              id="how-it-works-heading"
            >
              How FaultPlane Works
            </h2>
            <div className="fp-how-it-works-grid mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-6 md:grid-cols-3">
              <SpotlightCard
                className="fp-how-it-works-card group h-full p-7"
                href="#quickstart"
              >
                <span className="fp-how-it-works-number">01</span>
                <p>SAVE</p>
                <h3>Save</h3>
                <p>Preserve execution checkpoints.</p>
              </SpotlightCard>
              <SpotlightCard
                className="fp-how-it-works-card group h-full p-7"
                href="#quickstart"
              >
                <span className="fp-how-it-works-number">02</span>
                <p>DETECT</p>
                <h3>Detect</h3>
                <p>Identify worker failures.</p>
              </SpotlightCard>
              <SpotlightCard
                className="fp-how-it-works-card group h-full p-7"
                href="#quickstart"
              >
                <span className="fp-how-it-works-number">03</span>
                <p>RECOVER</p>
                <h3>Recover</h3>
                <p>Restore saved state on a healthy worker.</p>
              </SpotlightCard>
            </div>
            <div className="mt-8 text-center">
              <p className="fp-how-it-works-note inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-100/90 px-4 py-1.5 text-xs text-slate-600">
                <span aria-hidden="true">ⓘ</span>
                External tool actions may require application-level retries and
                idempotency.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="fp-use-cases-section bg-white py-20 sm:py-28"
        id="use-cases"
        aria-labelledby="use-cases-heading"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
            <h2
              className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl"
              id="use-cases-heading"
            >
              Built for Long-Running AI Agents
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {useCases.map(({ title, description, Icon, color }) => (
              <SpotlightCard
                className="fp-use-case-card"
                href="#quickstart"
                key={title}
              >
                <span
                  className="fp-use-case-icon"
                  style={{ "--use-case-color": color } as CSSProperties}
                >
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section
        className="scroll-mt-24 bg-slate-50/60 py-20"
        id="product-suite"
        aria-labelledby="product-suite-heading"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="mb-8 max-w-2xl">
            <p className="mb-3 text-sm font-medium text-blue-700">
              Open Source · Free
            </p>
            <h2
              className="fp-product-suite-heading text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl"
              id="product"
            >
              One Runtime.
              <br />
              <span className="whitespace-nowrap bg-gradient-to-r from-[#1A73E8] to-[#2563EB] bg-clip-text text-transparent">
                Reliable AI Agent Execution.
              </span>
            </h2>
            <p className="fp-product-suite-subheadline mb-0 mt-3 max-w-xl text-base leading-7 text-zinc-600">
              Start with{" "}
              <span className="font-semibold text-slate-900">
                FaultPlane Core Runtime.
              </span>{" "}
              Additional products and capabilities are outlined on the roadmap.
            </p>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-5 lg:gap-6">
            {products.slice(0, 1).map((product) => (
              <article
                className={`product-suite-card fp-hover-lift flex h-full min-h-[500px] flex-col overflow-hidden rounded-3xl border p-5 shadow-[0_12px_36px_rgba(15,23,42,0.08)] sm:p-7 ${
                  product.theme === "dark"
                    ? "product-suite-card-dark border-[#26344A] bg-[#0F172A] text-white"
                    : "product-suite-card-light border-zinc-200 bg-white text-zinc-950"
                }`}
                onMouseMove={(event) => {
                  const bounds = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty(
                    "--mouse-x",
                    `${event.clientX - bounds.left}px`,
                  );
                  event.currentTarget.style.setProperty(
                    "--mouse-y",
                    `${event.clientY - bounds.top}px`,
                  );
                }}
                key={product.name}
              >
                {product.theme === "dark" && (
                  <span className="fp-dark-horizon-light" aria-hidden="true" />
                )}
                <div
                  className={`product-suite-visual overflow-hidden rounded-3xl border ${
                    product.theme === "dark"
                      ? "product-suite-visual-dark border-white/10"
                      : "product-suite-visual-light border-zinc-200/80"
                  }`}
                >
                  <ProductVisual
                    kind={product.visual}
                    dark={product.theme === "dark"}
                  />
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <p className="product-suite-product-name mb-0 text-sm font-semibold">
                    {product.name}
                  </p>
                  <span className="product-suite-tier rounded-full px-3 py-1.5 text-xs font-semibold">
                    {product.tier}
                  </span>
                </div>
                <h3 className="product-suite-title mt-5 text-2xl font-bold leading-tight tracking-[-0.03em] sm:text-3xl">
                  {product.title}
                </h3>
                <p className="product-suite-description mb-0 mt-3 max-w-xl text-sm leading-6 sm:text-base sm:leading-7">
                  {product.description}
                </p>
                <a
                  className="fp-home-cta-primary product-suite-cta mt-auto w-fit"
                  href={product.href}
                  target={product.href.startsWith("https://") ? "_blank" : undefined}
                  rel={
                    product.href.startsWith("https://")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  {product.action} <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="scroll-mt-24 border-y border-slate-200/70 bg-white py-20"
        id="quickstart"
        aria-labelledby="quickstart-heading"
      >
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="fp-quickstart-shell mx-auto w-full max-w-6xl rounded-3xl border border-slate-200/80 bg-white p-8 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)] sm:p-12">
            <div className="mb-8 max-w-2xl">
              <p className="mb-3 text-sm font-medium text-blue-700">
                Start Building With FaultPlane
              </p>
              <h2
                className="text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl"
                id="quickstart-heading"
              >
                Install. Connect. Verify.
              </h2>
              <p className="mb-0 mt-3 text-base leading-7 text-slate-600">
                Install the local runtime, route a supported client through the
                proxy, and verify your configuration.
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="fp-quickstart-steps relative space-y-3 lg:col-span-5">
                {quickstartSteps.map((step, index) => (
                  <button
                    aria-pressed={activeQuickstartStep === index}
                    className={`fp-quickstart-step ${
                      activeQuickstartStep === index ? "is-active" : ""
                    }`}
                    key={step.label}
                    onClick={() => setActiveQuickstartStep(index)}
                    onMouseMove={(event) => {
                      const bounds = event.currentTarget.getBoundingClientRect();
                      event.currentTarget.style.setProperty(
                        "--mouse-x",
                        `${event.clientX - bounds.left}px`,
                      );
                      event.currentTarget.style.setProperty(
                        "--mouse-y",
                        `${event.clientY - bounds.top}px`,
                      );
                    }}
                    type="button"
                  >
                    <span
                      className={`fp-quickstart-step-label ${
                        activeQuickstartStep === index ? "is-active" : ""
                      }`}
                    >
                      {step.label}
                    </span>
                    <span className="fp-quickstart-step-title">{step.title}</span>
                    <span className="fp-quickstart-step-description">
                      {step.description}
                    </span>
                  </button>
                ))}
              </div>

              <div className="fp-quickstart-console relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B101B] p-6 shadow-[0_24px_48px_-12px_rgba(15,23,42,0.28)] sm:p-8 lg:col-span-7">
                <span
                  aria-hidden="true"
                  className="fp-quickstart-console-beam"
                />
                <div className="relative z-10">
                  {activeQuickstartStep === 0 && (
                    <>
                      <CopyCommand
                        key={installPlatform}
                        className="fp-quickstart-console-command fp-install-os-command"
                        language={
                          installPlatform === "unix"
                            ? "install.sh"
                            : "install.ps1"
                        }
                        command={
                          installPlatform === "unix"
                            ? "curl -fsSL https://faultplane.io/install.sh | bash"
                            : "irm https://faultplane.io/install.ps1 | iex"
                        }
                        toolbarContent={
                          <div
                            aria-label="Choose operating system"
                            className="fp-install-platform-tabs"
                            role="group"
                          >
                            <button
                              aria-pressed={installPlatform === "unix"}
                              onClick={() => setInstallPlatform("unix")}
                              type="button"
                            >
                              Linux
                            </button>
                            <button
                              aria-pressed={installPlatform === "windows"}
                              onClick={() => setInstallPlatform("windows")}
                              type="button"
                            >
                              Windows
                            </button>
                          </div>
                        }
                      />
                      <div
                        aria-label="Install output preview"
                        className="fp-quickstart-install-output"
                      >
                        <span>
                          <i aria-hidden="true">✓</i> Download complete
                        </span>
                        <span>
                          <i aria-hidden="true">✓</i> Setup complete
                        </span>
                      </div>
                    </>
                  )}
                  {activeQuickstartStep === 1 && (
                    <CopyCommand
                      className="fp-quickstart-console-command"
                      language="base_url"
                      command={'base_url="http://localhost:9090/v1"'}
                    />
                  )}
                  {activeQuickstartStep === 2 && (
                    <>
                      <CopyCommand
                        className="fp-quickstart-console-command"
                        language="health-check.sh"
                        command="curl http://localhost:8080/health"
                      />
                      <div className="fp-quickstart-console-simulator">
                        <p>Local recovery simulator</p>
                        <CopyCommand
                          className="fp-quickstart-console-command"
                          language="agent_sim"
                          command="go run ./data-plane/agent_sim"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a className="fp-home-cta-primary" href="/docs">
                Read Documentation <span aria-hidden="true">→</span>
              </a>
              <a className="fp-home-cta-secondary" href="/quickstart">
                View Quickstart
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="scroll-mt-24 border-y border-slate-200/70 bg-zinc-50/80 py-20"
        id="faq"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-4">
            <h2
              className="text-3xl font-semibold leading-tight tracking-[-0.035em]"
              id="faq-heading"
            >
              Engineering FAQ
            </h2>
            <p className="mb-0 mt-3 text-base leading-7 text-zinc-600">
              Clear boundaries. No magic claims.
            </p>
          </div>
          <div className="space-y-3 lg:col-span-8">
            {faqItems.map((item) => (
              <FaqAccordionItem item={item} key={item.question} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="fp-security-section bg-white py-20 sm:py-24"
        id="security"
        aria-labelledby="security-heading"
      >
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-10">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-700">
              Privacy &amp; Security
            </p>
            <h2
              className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl"
              id="security-heading"
            >
              Your Infrastructure.{" "}
              <span className="bg-gradient-to-r from-[#1A73E8] to-[#2563EB] bg-clip-text text-transparent">
                Your Control.
              </span>
            </h2>
            <p className="mb-0 mt-5 text-base leading-7 text-slate-600">
              Review deployment requirements and data boundaries before
              connecting production workloads. Capabilities depend on your
              selected plan, host, and integration.
            </p>
          </div>
          <ul className="fp-security-list">
            <li><span>Self-hosted deployment options</span></li>
            <li><span>Infrastructure-level control</span></li>
            <li><span>Transparent recovery behavior</span></li>
            <li>
              <span>Documented security boundaries</span>
              <a href="/security">Review security details</a>
            </li>
            <li>
              <span>Clear data-handling policies</span>
              <a href="/privacy">Read the privacy policy</a>
            </li>
          </ul>
        </div>
      </section>

      <section
        className="scroll-mt-24 bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        id="community"
        aria-labelledby="community-heading"
      >
        <div className="mx-auto w-full max-w-6xl rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-50 via-white to-blue-50/40 p-8 shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2
                className="text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl"
                id="community-heading"
              >
                Built in the Open
              </h2>
              <p className="mb-0 mt-3 text-base leading-7 text-zinc-600">
                Inspect the source code, run the local recovery simulator, and
                review verified developer benchmarks.
              </p>
            </div>
            <div className="fp-open-source-links flex shrink-0 flex-wrap items-center gap-3">
              <a
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-800 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                href="https://github.com/FaultPlane/FaultPlane"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Source on GitHub ↗
              </a>
              <a
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 shadow-xs transition-all hover:-translate-y-0.5 hover:bg-slate-50 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                href="/quickstart"
              >
                Run Local Benchmarks ↗
              </a>
              <a
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-blue-200/70 bg-blue-50 px-5 py-2.5 text-sm font-medium text-[#1A73E8] transition-all hover:-translate-y-0.5 hover:bg-blue-100/80 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                href="https://github.com/FaultPlane/FaultPlane/blob/main/docs/PIONEERS.md"
                target="_blank"
                rel="noopener noreferrer"
              >
                Community Pioneers →
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
