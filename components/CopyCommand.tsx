"use client";

import type { ReactNode } from "react";
import useCopyFeedback from "./useCopyFeedback";
import { Check, Copy } from "lucide-react";

type CopyCommandProps = {
  command: string;
  language: string;
  className?: string;
  toolbarContent?: ReactNode;
};

const codeTokens =
  /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[^\n]*|\b(?:curl|git|go|cd|npm|python|const|let|var|await|async|from|import|with|as|print|fetch|return|console|log|response)\b|https?:\/\/[^\s]+)/g;

const codeKeywords =
  /^(?:curl|git|go|cd|npm|python|const|let|var|await|async|from|import|with|as|print|fetch|return|console|log|response)$/;

export function renderHighlightedCode(command: string) {
  return command.split(codeTokens).map((token, index) => {
    if (token.startsWith("#")) {
      return (
        <span className="code-token-comment" key={`${index}-${token}`}>
          {token}
        </span>
      );
    }

    if (/^(["'])/.test(token) || /^https?:\/\//.test(token)) {
      return (
        <span className="code-token-string" key={`${index}-${token}`}>
          {token}
        </span>
      );
    }

    if (codeKeywords.test(token)) {
      return (
        <span className="code-token-keyword" key={`${index}-${token}`}>
          {token}
        </span>
      );
    }

    return token;
  });
}

export function CopyCommandPill({
  command,
  className = "",
}: {
  command: string;
  className?: string;
}) {
  const { copied, error, copyToClipboard } = useCopyFeedback();

  return (
    <div className={`copy-command-pill ${className}`.trim()}>
      <button
        type="button"
        className={`copy-command-pill-button${copied ? " is-copied" : ""}`}
        onClick={() =>
          void copyToClipboard(
            command,
            "Copy failed. Select the command and copy it manually.",
          )
        }
        aria-label={copied ? "Command copied" : `Copy ${command}`}
      >
        <span className="copy-command-pill-prompt" aria-hidden="true">
          $
        </span>
        <code>{renderHighlightedCode(command)}</code>
        <span className="copy-command-pill-action">
          {copied ? (
            <>
              <Check aria-hidden="true" size={14} />
              Copied
            </>
          ) : (
            <>
              <Copy aria-hidden="true" size={14} />
              Copy
            </>
          )}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Command copied to clipboard." : ""}
      </span>
      {error && (
        <span className="copy-command-pill-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export default function CopyCommand({
  command,
  language,
  className = "",
  toolbarContent,
}: CopyCommandProps) {
  const { copied, error, copyToClipboard } = useCopyFeedback();

  async function copyCommand() {
    await copyToClipboard(
      command,
      "Copy failed. Select the command and copy it manually.",
    );
  }

  return (
    <div className={`docs-code ${className}`.trim()}>
      <div className="docs-code-toolbar">
        <div className="docs-code-toolbar-meta">
          <span className="docs-code-window-controls" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="docs-code-language">{language}</span>
        </div>
        {toolbarContent}
        <button
          type="button"
          className={`docs-copy-button${copied ? " is-copied" : ""}`}
          onClick={copyCommand}
          aria-label={copied ? "Code copied" : "Copy code"}
        >
          {copied ? (
            <Check aria-hidden="true" size={14} />
          ) : (
            <Copy aria-hidden="true" size={14} />
          )}
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
      <pre className="w-full max-w-full min-w-0 overflow-x-auto text-xs sm:text-sm">
        <code>{renderHighlightedCode(command)}</code>
      </pre>
      <p className="docs-copy-feedback" aria-live="polite">
        {error || (copied ? "Copied to clipboard." : "")}
      </p>
    </div>
  );
}
