"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyCommandProps = {
  command: string;
  language: string;
};

export default function CopyCommand({ command, language }: CopyCommandProps) {
  const [feedback, setFeedback] = useState("");

  async function copyCommand() {
    if (!navigator.clipboard?.writeText) {
      setFeedback("Clipboard unavailable. Select the command to copy it.");
      return;
    }

    try {
      await navigator.clipboard.writeText(command);
      setFeedback("Copied to clipboard.");
    } catch (error) {
      console.error("Could not copy the command.", error);
      setFeedback("Copy failed. Select the command and copy it manually.");
    }
  }

  return (
    <div className="docs-code">
      <div className="docs-code-toolbar">
        <span>{language}</span>
        <button
          type="button"
          className="docs-copy-button"
          onClick={copyCommand}
          aria-label="Copy command to clipboard"
        >
          {feedback === "Copied to clipboard." ? (
            <Check aria-hidden="true" size={14} />
          ) : (
            <Copy aria-hidden="true" size={14} />
          )}
          {feedback === "Copied to clipboard." ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{command}</code>
      </pre>
      <p className="docs-copy-feedback" aria-live="polite">
        {feedback}
      </p>
    </div>
  );
}
