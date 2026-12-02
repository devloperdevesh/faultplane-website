"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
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
  external?: boolean;
};

const platformFeatures: MenuEntry[] = [
  {
    label: "Live Socket Failover",
    description:
      "Detect broken upstream sockets and hot-swap standby workers mid-stream.",
    href: "/#product",
    icon: Activity,
    tone: "blue",
  },
  {
    label: "Zero-Copy Ring Buffer",
    description:
      "Checkpoint SSE frames and tool chunks with explicit stream offsets.",
    href: "/#product",
    icon: Layers3,
    tone: "green",
  },
  {
    label: "FaultPlane Shield™ (eBPF)",
    description:
      "Kernel-level XDP packet flood protection for supported GPU fleets.",
    href: "/#shield",
    icon: Shield,
    tone: "rose",
  },
  {
    label: "Runaway Token Guard",
    description:
      "Enforce configured spend limits to help contain runaway agent loops.",
    href: "/#shield",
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
    href: "/#teams",
    icon: Terminal,
    tone: "blue",
  },
  {
    label: "Multi-Step Tool Workflows",
    description: "Keep session state available across upstream failures.",
    href: "/#product",
    icon: Layers3,
    tone: "green",
  },
  {
    label: "Spot GPU Preemption Recovery",
    description: "Validate a configured standby recovery path.",
    href: "/#production-economics",
    icon: Activity,
    tone: "rose",
  },
  {
    label: "Runaway Loop Cost Control",
    description: "Apply configured limits to help manage inference spend.",
    href: "/#shield",
    icon: Zap,
    tone: "amber",
  },
];

const supportedStacks: MenuEntry[] = [
  {
    label: "OpenAI & Anthropic ecosystems",
    description: "Review provider-specific integration requirements.",
    href: "/docs",
    icon: Network,
    tone: "blue",
  },
  {
    label: "vLLM & HuggingFace TGI",
    description: "Evaluate model-serving options for your architecture.",
    href: "/architecture",
    icon: Layers3,
    tone: "green",
  },
  {
    label: "LangGraph & CrewAI",
    description: "Keep your existing agent framework in the stack.",
    href: "/#integrations",
    icon: Activity,
    tone: "amber",
  },
  {
    label: "Linux Kernel 5.15+ & Kubernetes",
    description: "Review runtime and deployment requirements.",
    href: "/architecture",
    icon: Shield,
    tone: "rose",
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
    label: "Security & VPC Privacy",
    description: "Review security details and data boundaries.",
    href: "/security",
    icon: Shield,
    tone: "rose",
  },
  {
    label: "GitHub Issues & Roadmap",
    description: "Browse the public project and open issues.",
    href: "https://github.com/devloperdevesh/FaultPlane/issues",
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
      </span>
    </>
  );

  return entry.external ? (
    <a
      className="mega-feature-link min-w-0 flex items-start gap-3.5 p-3 rounded-xl"
      href={entry.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onNavigate}
    >
      {content}
    </a>
  ) : (
    <Link
      className="mega-feature-link min-w-0 flex items-start gap-3.5 p-3 rounded-xl"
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
          href="https://github.com/devloperdevesh/FaultPlane"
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
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelActivation = useRef<"hover" | "click" | null>(null);
  const scrollProgressRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    let progressFrame = 0;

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
      }
    }

    function resetOnResize() {
      cancelPanelClose();
      panelActivation.current = null;
      setActivePanel(null);
      closeMobileMenu();
      updateScrollProgress();
    }

    function updateScrollProgress() {
      if (progressFrame !== 0) return;
      progressFrame = window.requestAnimationFrame(() => {
        progressFrame = 0;
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0
            ? Math.min(window.scrollY / scrollableHeight, 1)
            : 0;
        scrollProgressRef.current?.style.setProperty(
          "transform",
          `scaleX(${progress})`,
        );
      });
    }

    updateScrollProgress();
    window.addEventListener("keydown", closeMenus);
    window.addEventListener("resize", resetOnResize);
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    return () => {
      window.removeEventListener("keydown", closeMenus);
      window.removeEventListener("resize", resetOnResize);
      window.removeEventListener("scroll", updateScrollProgress);
      if (progressFrame !== 0) window.cancelAnimationFrame(progressFrame);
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
      <div
        ref={scrollProgressRef}
        aria-hidden="true"
        className="nav-scroll-progress"
      />
      <div className="nav-shell w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
        <Logo />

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
                className="mega-menu-trigger"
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
          <Link className="nav-direct-link" href="/#pricing">
            Pricing
          </Link>
          <Link className="nav-direct-link" href="/docs">
            Docs
          </Link>
          <button
            className="nav-command-trigger"
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-haspopup="dialog"
          >
            <Search size={14} aria-hidden="true" />
            Search / Quick Jump
            <kbd>⌘K</kbd>
          </button>
        </div>

        <div className="nav-actions">
          <a
            className="nav-sign-in"
            href="https://faultplane.vercel.app/login"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sign in
          </a>
          <a
            className="nav-primary-cta"
            href="https://faultplane.vercel.app/signup"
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
            <Link href="/#pricing" onClick={closeMobileMenu}>
              Pricing
            </Link>
            <Link href="/docs" onClick={closeMobileMenu}>
              Docs
            </Link>
            <button
              className="nav-mobile-command-trigger"
              type="button"
              onClick={() => setCommandOpen(true)}
            >
              <Search size={16} aria-hidden="true" />
              Search / Quick Jump <kbd>⌘K</kbd>
            </button>
          </div>
        </div>
        <div className="nav-mobile-actions">
          <a
            href="https://faultplane.vercel.app/login"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobileMenu}
          >
            Sign in
          </a>
          <a
            className="nav-mobile-primary"
            href="https://faultplane.vercel.app/signup"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobileMenu}
          >
            Get Started Free <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
      </nav>
      <CommandPalette
        key={commandOpen ? "open" : "closed"}
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </>
  );
}
