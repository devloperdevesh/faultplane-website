"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Search, X } from "lucide-react";
import useCopyFeedback from "./useCopyFeedback";

type Command = {
  label: string;
  description: string;
  href: string;
  external?: boolean;
};

const commands: Command[] = [
  {
    label: "Live Failover Demo",
    description: "Jump to the interactive browser simulation",
    href: "/#demo",
  },
  {
    label: "Spot GPU Preemption Guide",
    description: "Read about Spot GPU interruptions and agent recovery",
    href: "/guides/spot-gpu-preemptions-ai-agents",
  },
  {
    label: "Architecture",
    description: "Explore the runtime topology",
    href: "/architecture",
  },
  {
    label: "Pricing & Shield",
    description: "Review commercial plans",
    href: "/pricing#deployment-options",
  },
  {
    label: "Quickstart CLI",
    description: "Build and run the Go daemon",
    href: "/quickstart",
  },
  {
    label: "Documentation",
    description: "Browse the API reference and guides",
    href: "/docs",
  },
  {
    label: "Control Plane",
    description: "Open the FaultPlane workspace sign-in",
    href: "https://faultplane.vercel.app/",
    external: true,
  },
];

const daemonCommand = "go run ./cmd/daemon";

export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const { copied, error, copyToClipboard } = useCopyFeedback();
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredCommands = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.description}`
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
  }, [open]);

  if (!open) return null;

  async function copyCommand() {
    await copyToClipboard(
      daemonCommand,
      "Copy failed. Select the command and copy it manually.",
    );
  }

  return (
    <div
      className="command-palette-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="command-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigator"
      >
        <div className="command-palette-search">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            aria-label="Search pages and sections"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="Search pages and sections..."
          />
          <kbd aria-hidden="true">Esc</kbd>
          <button
            className="command-palette-close"
            type="button"
            onClick={onClose}
            aria-label="Close quick navigator"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <div className="command-palette-results">
          {filteredCommands.length ? (
            filteredCommands.map((command) => {
              const content = (
                <>
                  <span>
                    <strong>{command.label}</strong>
                    <small>{command.description}</small>
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </>
              );

              return command.external ? (
                <a
                  href={command.href}
                  key={command.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                >
                  {content}
                </a>
              ) : (
                <Link
                  href={command.href}
                  key={command.label}
                  onClick={onClose}
                >
                  {content}
                </Link>
              );
            })
          ) : (
            <p className="command-palette-empty">No matching destinations.</p>
          )}
        </div>

        <div className="command-palette-footer">
          <code>{daemonCommand}</code>
          <button
            className={copied ? "is-copied" : ""}
            type="button"
            onClick={copyCommand}
          >
            {copied ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            {copied ? "✓ Copied" : "Copy"}
          </button>
        </div>
        <p className="command-palette-feedback" aria-live="polite">
          {error || (copied ? "Command copied." : "")}
        </p>
      </section>
    </div>
  );
}
