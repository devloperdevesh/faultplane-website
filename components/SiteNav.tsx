"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  FlaskConical,
  Layers3,
  Menu,
  Network,
  Search,
  Shield,
  Terminal,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Logo from "./Logo";
import CommandPalette from "./CommandPalette";

type MenuEntry = {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
  tone: "blue" | "green" | "amber" | "rose";
  status?: "Supported" | "Roadmap";
  external?: boolean;
};

const platformFeatures: MenuEntry[] = [
  {
    label: "Live Socket Failover",
    description:
      "Detect broken upstream sockets and hot-swap standby workers mid-stream.",
    href: "/#demo",
    icon: Activity,
    tone: "blue",
  },
  {
    label: "Zero-Copy Ring Buffer",
    description:
      "Checkpoint SSE frames and tool chunks with explicit stream offsets.",
    href: "/#product-suite",
    icon: Layers3,
    tone: "green",
  },
  {
    label: "FaultPlane Shield™ (eBPF)",
    description:
      "Kernel-level XDP packet flood protection for supported GPU fleets.",
    href: "/#product-suite",
    icon: Shield,
    tone: "rose",
  },
  {
    label: "Runaway Token Guard",
    description:
      "Enforce configured spend limits to help contain runaway agent loops.",
    href: "/#product-suite",
    icon: Zap,
    tone: "amber",
  },
  {
    label: "Local Daemon HTTP API",
    description:
      "Call the registered health, telemetry, worker, and control routes.",
    href: "/docs",
    icon: Network,
    tone: "blue",
  },
  {
    label: "Interactive Failure Lab",
    description:
      "Simulate worker crashes and inspect the recovery sequence live.",
    href: "/failure-lab",
    icon: FlaskConical,
    tone: "green",
  },
];

const solutionUseCases: MenuEntry[] = [
  {
    label: "Autonomous Coding Agents",
    description: "Test recovery for long-running code and tool workflows.",
    href: "/#demo",
    icon: Terminal,
    tone: "blue",
  },
  {
    label: "Multi-Step Tool Workflows",
    description: "Keep session state available across upstream failures.",
    href: "/#demo",
    icon: Layers3,
    tone: "green",
  },
  {
    label: "Spot GPU Preemption Recovery",
    description: "Validate a configured standby recovery path.",
    href: "/guides/spot-gpu-preemptions-ai-agents",
    icon: Activity,
    tone: "rose",
  },
  {
    label: "Runaway Loop Cost Control",
    description: "Apply configured limits to help manage inference spend.",
    href: "/#product-suite",
    icon: Zap,
    tone: "amber",
  },
];

const supportedStacks: MenuEntry[] = [
  {
    label: "OpenAI & Anthropic APIs",
    description: "Route compatible provider requests through the local gateway.",
    href: "/docs",
    icon: Network,
    tone: "blue",
    status: "Supported",
  },
  {
    label: "LangGraph workflows",
    description: "Recover supported agent workloads through the same gateway.",
    href: "/architecture",
    icon: Layers3,
    tone: "green",
    status: "Supported",
  },
  {
    label: "vLLM endpoints",
    description: "Connect through OpenAI-compatible chat-completions routes.",
    href: "/docs",
    icon: Activity,
    tone: "amber",
    status: "Supported",
  },
  {
    label: "CrewAI integrations",
    description: "Dedicated framework support is on the roadmap.",
    href: "/roadmap",
    icon: Shield,
    tone: "rose",
    status: "Roadmap",
  },
  {
    label: "Hugging Face TGI",
    description: "Dedicated serving support is on the roadmap.",
    href: "/roadmap",
    icon: Network,
    tone: "blue",
    status: "Roadmap",
  },
];

const developerLinks: MenuEntry[] = [
  {
    label: "60-Second Quickstart",
    description: "Build and run the local Go runtime.",
    href: "/quickstart",
    icon: Terminal,
    tone: "blue",
  },
  {
    label: "Architecture Overview",
    description: "Explore the runtime and recovery path.",
    href: "/architecture",
    icon: Network,
    tone: "green",
  },
  {
    label: "Engineering Guides",
    description: "Read practical guides for resilient AI workloads.",
    href: "/guides",
    icon: BookOpen,
    tone: "amber",
  },
  {
    label: "Engineering Blog",
    description: "Read technical comparisons and engineering notes.",
    href: "/blog",
    icon: BookOpen,
    tone: "blue",
  },
  {
    label: "Changelog",
    description: "See product releases and runtime updates.",
    href: "/changelog",
    icon: Activity,
    tone: "green",
  },
  {
    label: "Security & VPC Privacy",
    description: "Review security details and data boundaries.",
    href: "/security",
    icon: Shield,
    tone: "rose",
  },
  {
    label: "GitHub Issues & Roadmap",
    description: "Browse the public project and open issues.",
    href: "https://github.com/FaultPlane/FaultPlane/issues",
    icon: Activity,
    tone: "blue",
    external: true,
  },
  {
    label: "Terms & MSA",
    description: "Read the terms and commercial agreement.",
    href: "/msa",
    icon: Check,
    tone: "green",
  },
];

const menuGroups = [
  { id: "platform", label: "Platform" },
  { id: "solutions", label: "Solutions" },
  { id: "developers", label: "Developers" },
] as const;

type MenuId = (typeof menuGroups)[number]["id"];

function FeatureLink({
  entry,
  onNavigate,
}: {
  entry: MenuEntry;
  onNavigate?: () => void;
}) {
  const Icon = entry.icon;
  const content = (
    <>
      <span className={`mega-feature-icon mega-feature-icon-${entry.tone}`}>
        <Icon size={18} aria-hidden="true" />
      </span>
      <span className="mega-feature-copy min-w-0 flex-1 break-words leading-snug">
        <strong>{entry.label}</strong>
        <small>{entry.description}</small>
        {entry.status && (
          <span
            className={`mega-status-pill mega-status-pill-${entry.status.toLowerCase()}`}
          >
            {entry.status}
          </span>
        )}
      </span>
    </>
  );

  return entry.external ? (
    <a
      className="mega-feature-link min-w-0 flex items-start gap-3.5 rounded-xl p-3 transition-colors hover:bg-slate-50"
      href={entry.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onNavigate}
    >
      {content}
    </a>
  ) : (
    <Link
      className="mega-feature-link min-w-0 flex items-start gap-3.5 rounded-xl p-3 transition-colors hover:bg-slate-50"
      href={entry.href}
      onClick={onNavigate}
    >
      {content}
    </Link>
  );
}

function MenuPanel({
  menu,
  onNavigate,
}: {
  menu: MenuId;
  onNavigate?: () => void;
}) {
  if (menu === "platform") {
    return (
      <div className="mega-panel-grid mega-panel-platform">
        <div className="mega-panel-features">
          {platformFeatures.map((entry) => (
            <FeatureLink
              key={entry.label}
              entry={entry}
              onNavigate={onNavigate}
            />
          ))}
        </div>
        <aside className="mega-highlight-card">
          <svg
            className="mega-handoff-graphic"
            viewBox="0 0 300 94"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M22 48h82m0 0 28-25m-28 25 28 25m0-50h58m-58 50h58m0-50 26 25m-26 25 26-25h42"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeDasharray="5 6"
            />
            <circle cx="22" cy="48" r="8" fill="#1A73E8" />
            <circle cx="132" cy="23" r="8" fill="#EA4335" />
            <circle cx="132" cy="73" r="8" fill="#FBBC04" />
            <circle cx="214" cy="23" r="8" fill="#34A853" />
            <circle cx="214" cy="73" r="8" fill="#CBD5E1" />
            <circle cx="278" cy="48" r="8" fill="#1A73E8" />
          </svg>
          <span className="mega-card-eyebrow">RUNTIME ARCHITECTURE</span>
          <h3>OS-Boundary Session Continuity</h3>
          <p>
            Keep multi-hour AI agents recoverable without rewriting your
            application.
          </p>
          <Link href="/architecture" onClick={onNavigate}>
            Explore Platform <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    );
  }

  if (menu === "solutions") {
    return (
      <div className="mega-panel-grid mega-panel-solutions">
        <div className="mega-panel-features mega-panel-solution-features">
          <div className="mega-list-column">
            <span className="mega-card-eyebrow">USE CASES</span>
            {solutionUseCases.map((entry) => (
              <FeatureLink
                key={entry.label}
                entry={entry}
                onNavigate={onNavigate}
              />
            ))}
          </div>
          <div className="mega-list-column">
            <span className="mega-card-eyebrow">AI ECOSYSTEMS</span>
            {supportedStacks.map((entry) => (
              <FeatureLink
                key={entry.label}
                entry={entry}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
        <aside className="mega-highlight-card mega-proof-card">
          <span className="mega-card-eyebrow">OPEN-SOURCE SIMULATOR</span>
          <h3>Inspect the recovery path.</h3>
          <p>
            The quickstart simulator demonstrates checkpoint restoration after
            a simulated crash. Pair it with provider-level tests to assess
            token continuity for your streaming protocol.
          </p>
          <span className="mega-proof-status">
            <Check size={14} aria-hidden="true" />
            Reproducible local workflow
          </span>
          <Link href="/failure-lab" onClick={onNavigate}>
            Run Failure Lab <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    );
  }

  return (
    <div className="mega-panel-grid mega-panel-developers">
      <div className="mega-panel-developer-links">
        {developerLinks.map((entry) => (
          <FeatureLink
            key={entry.label}
            entry={entry}
            onNavigate={onNavigate}
          />
        ))}
      </div>
      <aside className="mega-highlight-card mega-community-card">
        <span className="mega-card-eyebrow">OPEN-SOURCE &amp; COMMUNITY</span>
        <h3>Open-Source Core in Go &amp; eBPF</h3>
        <p>
          Audit the code, run local crash simulations, and connect with us
          through the FaultPlane community.
        </p>
        <a
          href="https://github.com/FaultPlane/FaultPlane"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
        >
          GitHub Repository <ArrowRight size={15} aria-hidden="true" />
        </a>
        <a
          href="https://www.linkedin.com/company/faultplane/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
        >
          LinkedIn <ArrowRight size={15} aria-hidden="true" />
        </a>
      </aside>
    </div>
  );
}

export default function SiteNav() {
  const [activePanel, setActivePanel] = useState<MenuId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<MenuId | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [agentMode, setAgentMode] = useState(false);
  const [agentDrawerOpen, setAgentDrawerOpen] = useState(false);
  const [agentContext, setAgentContext] = useState("");
  const [agentContextLoading, setAgentContextLoading] = useState(false);
  const [agentContextError, setAgentContextError] = useState("");
  const [agentCopyStatus, setAgentCopyStatus] = useState("");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelActivation = useRef<"hover" | "click" | null>(null);

  const cancelPanelClose = () => {
    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const schedulePanelClose = () => {
    if (panelActivation.current === "click") return;
    cancelPanelClose();
    closeTimer.current = setTimeout(() => {
      panelActivation.current = null;
      setActivePanel(null);
      closeTimer.current = null;
    }, 150);
  };

  const openHoveredPanel = (menu: MenuId) => {
    cancelPanelClose();
    panelActivation.current = "hover";
    setActivePanel(menu);
  };

  const toggleClickedPanel = (menu: MenuId) => {
    cancelPanelClose();
    if (activePanel === menu && panelActivation.current === "hover") {
      panelActivation.current = "click";
      return;
    }

    if (activePanel === menu) {
      panelActivation.current = null;
      setActivePanel(null);
      return;
    }

    panelActivation.current = "click";
    setActivePanel(menu);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobilePanel(null);
  };

  const closeAgentDrawer = () => {
    setAgentMode(false);
    setAgentDrawerOpen(false);
    setAgentCopyStatus("");
  };

  const openAgentDrawer = async () => {
    setAgentMode(true);
    setAgentDrawerOpen(true);
    setAgentContextError("");
    setAgentCopyStatus("");
    if (agentContext || agentContextLoading) return;

    setAgentContextLoading(true);
    try {
      const response = await fetch("/llms.txt");
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const context = await response.text();
      if (!context.trim()) {
        throw new Error("The agent context file is empty.");
      }
      setAgentContext(context);
    } catch (error) {
      setAgentContextError(
        error instanceof Error
          ? `Could not load Agent Quickstart Context: ${error.message}`
          : "Could not load Agent Quickstart Context.",
      );
    } finally {
      setAgentContextLoading(false);
    }
  };

  const copyAgentContext = async () => {
    if (!agentContext) return;
    try {
      await navigator.clipboard.writeText(agentContext);
      setAgentCopyStatus("Context copied to clipboard.");
    } catch (error) {
      setAgentCopyStatus(
        error instanceof Error
          ? `Could not copy context: ${error.message}`
          : "Could not copy context.",
      );
    }
  };

  useEffect(() => {
    function closeMenus(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
      }
      if (event.key === "Escape") {
        cancelPanelClose();
        panelActivation.current = null;
        setActivePanel(null);
        closeMobileMenu();
        setCommandOpen(false);
        closeAgentDrawer();
      }
    }

    function resetOnResize() {
      cancelPanelClose();
      panelActivation.current = null;
      setActivePanel(null);
      closeMobileMenu();
    }

    window.addEventListener("keydown", closeMenus);
    window.addEventListener("resize", resetOnResize);
    return () => {
      window.removeEventListener("keydown", closeMenus);
      window.removeEventListener("resize", resetOnResize);
      cancelPanelClose();
    };
  }, []);

  return (
    <>
      <nav
        className="site-nav bg-white/85 backdrop-blur-xl border-b border-zinc-200/70 transition-all duration-300"
        aria-label="Primary navigation"
        onMouseEnter={cancelPanelClose}
        onMouseLeave={schedulePanelClose}
      >
      <div className="nav-shell w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="nav-brand-lockup">
          <Logo />
          <div className="mode-switcher" role="group" aria-label="Choose site mode">
            <button
              type="button"
              className={`mode-switcher-option${agentMode ? "" : " is-active"}`}
              aria-pressed={!agentMode}
              onClick={closeAgentDrawer}
            >
              Human
            </button>
            <button
              type="button"
              className={`mode-switcher-option${agentMode ? " is-active" : ""}`}
              aria-pressed={agentMode}
              onClick={() => void openAgentDrawer()}
            >
              Agent
            </button>
          </div>
        </div>

        <div className="nav-links">
          {menuGroups.map((group) => (
            <div
              className="nav-menu-item"
              key={group.id}
              onMouseEnter={() => openHoveredPanel(group.id)}
              onMouseLeave={schedulePanelClose}
            >
              <button
                type="button"
                className="mega-menu-trigger whitespace-nowrap"
                aria-haspopup="true"
                aria-expanded={activePanel === group.id}
                aria-controls={`${group.id}-mega-panel`}
                onClick={() => toggleClickedPanel(group.id)}
              >
                {group.label}
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              <div
                className="mega-menu-panel"
                id={`${group.id}-mega-panel`}
                role="region"
                aria-label={`${group.label} menu`}
                hidden={activePanel !== group.id}
                onMouseEnter={cancelPanelClose}
                onMouseLeave={schedulePanelClose}
              >
                <MenuPanel menu={group.id} />
              </div>
            </div>
          ))}
          <Link className="nav-direct-link whitespace-nowrap" href="/pricing#deployment-options">
            Pricing
          </Link>
          <Link className="nav-direct-link whitespace-nowrap" href="/docs">
            Docs
          </Link>
        </div>

        <div className="nav-actions">
          <button
            className="nav-command-trigger"
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-haspopup="dialog"
            aria-label="Search / Quick Jump"
          >
            <Search size={14} aria-hidden="true" />
          </button>
          <a
            className="nav-sign-in"
            href="https://faultplane.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sign in
          </a>
          <a
            className="nav-primary-cta"
            href="https://faultplane.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Started Free <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="nav-menu-toggle"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            setMobileMenuOpen((open) => !open);
            setMobilePanel(null);
          }}
        >
          {mobileMenuOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className="nav-mobile-panel"
        hidden={!mobileMenuOpen}
      >
        <div className="nav-mobile-scroll">
          <div className="mobile-mega-groups">
            {menuGroups.map((group) => (
              <section className="mobile-mega-group" key={group.id}>
                <button
                  type="button"
                  aria-expanded={mobilePanel === group.id}
                  aria-controls={`mobile-${group.id}-links`}
                  onClick={() =>
                    setMobilePanel((current) =>
                      current === group.id ? null : group.id,
                    )
                  }
                >
                  {group.label}
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                <div
                  className="mobile-mega-links"
                  id={`mobile-${group.id}-links`}
                  hidden={mobilePanel !== group.id}
                >
                  <MenuPanel menu={group.id} onNavigate={closeMobileMenu} />
                </div>
              </section>
            ))}
            <Link href="/pricing#deployment-options" onClick={closeMobileMenu}>
              Pricing
            </Link>
            <Link href="/docs" onClick={closeMobileMenu}>
              Docs
            </Link>
            <div className="nav-mobile-mode">
              <span>Site mode</span>
              <div className="mode-switcher" role="group" aria-label="Choose site mode">
                <button
                  type="button"
                  className={`mode-switcher-option${agentMode ? "" : " is-active"}`}
                  aria-pressed={!agentMode}
                  onClick={() => {
                    closeAgentDrawer();
                    closeMobileMenu();
                  }}
                >
                  Human
                </button>
                <button
                  type="button"
                  className={`mode-switcher-option${agentMode ? " is-active" : ""}`}
                  aria-pressed={agentMode}
                  onClick={() => {
                    closeMobileMenu();
                    void openAgentDrawer();
                  }}
                >
                  Agent
                </button>
              </div>
            </div>
            <button
              className="nav-mobile-command-trigger"
              type="button"
              onClick={() => setCommandOpen(true)}
            >
              <Search size={16} aria-hidden="true" />
              Search / Quick Jump
            </button>
          </div>
        </div>
        <div className="nav-mobile-actions">
          <a
            href="https://faultplane.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobileMenu}
          >
            Sign in
          </a>
          <a
            className="nav-mobile-primary"
            href="https://faultplane.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobileMenu}
          >
            Get Started Free <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
      </nav>
      {agentDrawerOpen && (
        <div
          className="agent-context-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeAgentDrawer();
          }}
        >
          <section
            aria-labelledby="agent-context-title"
            aria-modal="true"
            className="agent-context-drawer"
            role="dialog"
          >
            <header className="agent-context-header">
              <div>
                <span className="agent-context-eyebrow">FAULTPLANE / AGENT MODE</span>
                <h2 id="agent-context-title">Quickstart context</h2>
                <p>Copy the architecture and setup notes into your coding agent.</p>
              </div>
              <button
                type="button"
                className="agent-context-close"
                onClick={closeAgentDrawer}
                aria-label="Close Agent Quickstart Context"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </header>
            <div className="agent-context-command">
              <code>curl -s https://faultplane.io/llms.txt</code>
              <a href="/llms.txt" target="_blank" rel="noopener noreferrer">
                Open text
              </a>
            </div>
            {agentContextLoading ? (
              <p className="agent-context-feedback" role="status">
                Loading the public agent context…
              </p>
            ) : agentContextError ? (
              <p className="agent-context-feedback is-error" role="alert">
                {agentContextError}
              </p>
            ) : (
              <pre className="agent-context-content">
                {agentContext || "Agent context is not available."}
              </pre>
            )}
            <footer className="agent-context-footer">
              <span className="agent-context-feedback" role="status">
                {agentCopyStatus}
              </span>
              <button
                type="button"
                className="agent-context-copy"
                onClick={() => void copyAgentContext()}
                disabled={!agentContext}
              >
                <Copy size={15} aria-hidden="true" />
                Copy context
              </button>
            </footer>
          </section>
        </div>
      )}
      <CommandPalette
        key={commandOpen ? "open" : "closed"}
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </>
  );
}
