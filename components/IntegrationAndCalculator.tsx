"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import useCopyFeedback from "./useCopyFeedback";
import { renderHighlightedCode } from "./CopyCommand";

const endpoint = "http://localhost:8080";

type Snippet = {
  id: string;
  label: string;
  copy: string;
  lines: { text: string; changed?: boolean }[];
};

const snippets: Snippet[] = [
  {
    id: "python",
    label: "Python · Health",
    copy: `from urllib.request import urlopen\n\nwith urlopen("${endpoint}/health") as response:\n    print(response.read().decode())`,
    lines: [
      { text: "from urllib.request import urlopen" },
      { text: "" },
      { text: `with urlopen("${endpoint}/health") as response:` },
      { text: "    print(response.read().decode())" },
    ],
  },
  {
    id: "typescript",
    label: "TypeScript · Metrics",
    copy: `const response = await fetch("${endpoint}/api/metrics");\nconst metrics = await response.json();\nconsole.log(metrics);`,
    lines: [
      { text: `const response = await fetch("${endpoint}/api/metrics");` },
      { text: "const metrics = await response.json();" },
      { text: "console.log(metrics);" },
    ],
  },
  {
    id: "curl",
    label: "cURL · Health & Metrics",
    copy: `curl ${endpoint}/health\ncurl ${endpoint}/api/metrics`,
    lines: [
      { text: `curl ${endpoint}/health` },
      { text: `curl ${endpoint}/api/metrics` },
    ],
  },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

export function IntegrationSwitcher() {
  const [activeSnippet, setActiveSnippet] = useState(snippets[0]);
  const { copied, error, copyToClipboard, clearStatus } = useCopyFeedback();

  const copySnippet = async () => {
    await copyToClipboard(
      activeSnippet.copy,
      "Copy failed. Select and copy the snippet manually.",
    );
  };

  return (
    <section className="section integration-section scroll-mt-24 pt-16 sm:pt-24" id="integration">
      <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="section-heading">
          <span className="section-kicker">LOCAL GATEWAY API</span>
          <h2>Test the local health and metrics routes.</h2>
          <p>
            Run a quick check against the management and telemetry routes
            available in the public Go daemon.
          </p>
        </div>

        <div className="integration-card">
          <div className="integration-toolbar">
            <div className="integration-toolbar-leading">
              <span className="integration-window-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <div className="integration-tabs" role="tablist" aria-label="Integration examples">
                {snippets.map((snippet) => (
                  <button
                    key={snippet.id}
                    type="button"
                    role="tab"
                    id={`integration-tab-${snippet.id}`}
                    aria-selected={activeSnippet.id === snippet.id}
                    aria-controls={`integration-panel-${snippet.id}`}
                    onClick={() => {
                      setActiveSnippet(snippet);
                      clearStatus();
                    }}
                  >
                    {snippet.label}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              className={`integration-copy${copied ? " is-copied" : ""}`}
              onClick={copySnippet}
              aria-label={copied ? "Snippet copied" : "Copy snippet"}
            >
              {copied ? (
                <Check size={14} aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              {copied ? "✓ Copied" : "Copy Snippet"}
            </button>
          </div>

          <pre
            className="integration-code w-full max-w-full min-w-0 overflow-x-auto text-xs sm:text-sm"
            id={`integration-panel-${activeSnippet.id}`}
            role="tabpanel"
            aria-labelledby={`integration-tab-${activeSnippet.id}`}
            aria-label={activeSnippet.label}
          >
            <code>
              {activeSnippet.lines.map((line, index) => (
                <span
                  className={line.changed ? "integration-code-changed" : undefined}
                  key={`${activeSnippet.id}-${index}`}
                >
                  {renderHighlightedCode(line.text || "\u00a0")}
                  {"\n"}
                </span>
              ))}
            </code>
          </pre>
          <div className="integration-foot">
            <span className="integration-foot-target">
              <i aria-hidden="true" />
              Local daemon · 127.0.0.1:8080
            </span>
            <span className="integration-foot-note">
              OpenAI-compatible SSE proxy · http://localhost:9090/v1/chat/completions
            </span>
            <span className="integration-copy-status" aria-live="polite">
              {error || (copied ? "Copied to clipboard." : "")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TokenSavingsCalculator() {
  const [crashesPerMonth, setCrashesPerMonth] = useState(20);
  const [wastedCostPerCrash, setWastedCostPerCrash] = useState(180);
  const annualSavings = crashesPerMonth * wastedCostPerCrash * 12;

  return (
    <section className="section savings-section scroll-mt-24" id="savings-calculator">
      <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="section-heading">
          <span className="section-kicker">TOKEN &amp; GPU SAVINGS</span>
          <h2>Estimate the cost of lost sessions.</h2>
          <p>
            Set your monthly crash count and estimated compute and token cost
            per crash to see a yearly recovery estimate.
          </p>
        </div>

        <div className="savings-card">
          <div className="savings-controls">
            <label className="savings-control">
              <span>
                Long-Running Agent Crashes / Month
                <strong>{crashesPerMonth}</strong>
              </span>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={crashesPerMonth}
                onChange={(event) =>
                  setCrashesPerMonth(Number(event.currentTarget.value))
                }
                aria-label="Long-Running Agent Crashes per Month"
              />
              <small>Adjust to match your observed monthly failures.</small>
            </label>

            <label className="savings-control">
              <span>
                Average Wasted Compute &amp; Tokens per Crash
                <strong>{formatCurrency(wastedCostPerCrash)}</strong>
              </span>
              <input
                type="range"
                min="0"
                max="5000"
                step="10"
                value={wastedCostPerCrash}
                onChange={(event) =>
                  setWastedCostPerCrash(Number(event.currentTarget.value))
                }
                aria-label="Average Wasted Compute and Tokens per Crash"
              />
              <small>Estimate the compute and tokens spent before recovery.</small>
            </label>
          </div>

          <div className="savings-result" aria-live="polite">
            <span>MODELED ANNUAL LOSS EXPOSURE</span>
            <strong>{formatCurrency(annualSavings)} / yr</strong>
            <small>
              Estimate assumes recovered sessions avoid the listed loss. Actual
              savings vary by workload.
            </small>
            <a className="button button-dark" href="/quickstart">
              Review the quickstart <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
