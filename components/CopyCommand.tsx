"use client";

import useCopyFeedback from "./useCopyFeedback";
import { Check, Copy } from "lucide-react";

type CopyCommandProps = {
  command: string;
  language: string;
};

export default function CopyCommand({ command, language }: CopyCommandProps) {
  const { copied, error, copyToClipboard } = useCopyFeedback();

  async function copyCommand() {
    await copyToClipboard(
      command,
      "Copy failed. Select the command and copy it manually.",
    );
  }

  return (
    <div className="docs-code">
      <div className="docs-code-toolbar">
        <span>{language}</span>
        <button
          type="button"
          className={`docs-copy-button${copied ? " is-copied" : ""}`}
          onClick={copyCommand}
          aria-label="Copy command to clipboard"
        >
          {copied ? (
            <Check aria-hidden="true" size={14} />
          ) : (
            <Copy aria-hidden="true" size={14} />
          )}
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{command}</code>
      </pre>
      <p className="docs-copy-feedback" aria-live="polite">
        {error || (copied ? "Copied to clipboard." : "")}
      </p>
    </div>
  );
}
