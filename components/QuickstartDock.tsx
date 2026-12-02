"use client";

import Link from "next/link";
import useCopyFeedback from "./useCopyFeedback";
import { Check, Copy } from "lucide-react";

const command = "go run ./cmd/daemon";

export default function QuickstartDock() {
  const { copied, error, copyToClipboard } = useCopyFeedback();

  async function copyCommand() {
    await copyToClipboard(
      command,
      "Copy failed; select the command to copy it manually.",
    );
  }

  return (
    <aside className="quickstart-dock" aria-label="Quickstart shortcuts">
      <button
        className={copied ? "is-copied" : ""}
        type="button"
        onClick={copyCommand}
        aria-label={copied ? "Command copied" : "Copy daemon command"}
      >
        {copied ? (
          <Check size={14} aria-hidden="true" />
        ) : (
          <Copy size={14} aria-hidden="true" />
        )}
        {copied ? <span>✓ Copied</span> : <code>$ {command}</code>}
      </button>
      <Link href="/quickstart">Quickstart</Link>
      <a
        href="https://faultplane.vercel.app/signup"
        target="_blank"
        rel="noopener noreferrer"
      >
        Start Free
      </a>
      <span className="sr-only" aria-live="polite">
        {error || (copied ? "Command copied." : "")}
      </span>
    </aside>
  );
}
