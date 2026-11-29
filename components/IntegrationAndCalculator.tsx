"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";

const endpoint = "http://localhost:9090/v1";
const integrationComment =
  "Point to FaultPlane—zero SDK changes, 9.4ms failover active";

const snippets = [
  {
    id: "python",
    label: "Python (OpenAI / LangChain)",
    copy: `from openai import OpenAI\n\nclient = OpenAI(\n    api_key="YOUR_API_KEY",\n    base_url="${endpoint}",  # ${integrationComment}\n)`,
    lines: [
      { text: "from openai import OpenAI" },
      { text: "" },
      { text: "client = OpenAI(" },
      { text: '    api_key="YOUR_API_KEY",' },
      {
        text: `    base_url="${endpoint}",  # ${integrationComment}`,
        changed: true,
      },
      { text: ")" },
    ],
  },
  {
    id: "typescript",
    label: "TypeScript (Vercel AI SDK)",
    copy: `const openai = createOpenAI({\n  apiKey: process.env.OPENAI_API_KEY,\n  baseURL: "${endpoint}", // ${integrationComment}\n});`,
    lines: [
      { text: "const openai = createOpenAI({" },
      { text: "  apiKey: process.env.OPENAI_API_KEY," },
      {
        text: `  baseURL: "${endpoint}", // ${integrationComment}`,
        changed: true,
      },
      { text: "});" },
    ],
  },
  {
    id: "curl",
    label: "cURL / Environment",
    copy: `export OPENAI_BASE_URL="${endpoint}" # ${integrationComment}\ncurl "$OPENAI_BASE_URL/chat/completions"`,
    lines: [
      {
        text: `export OPENAI_BASE_URL="${endpoint}" # ${integrationComment}`,
        changed: true,
      },
      { text: 'curl "$OPENAI_BASE_URL/chat/completions"' },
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
  const [copyStatus, setCopyStatus] = useState("");

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(activeSnippet.copy);
      setCopyStatus("Snippet copied.");
    } catch {
      setCopyStatus("Copy failed. Select and copy the snippet manually.");
    }
  };

  return (
    <section className="section integration-section scroll-mt-24" id="integration">
      <div className="container max-w-[1160px] mx-auto px-6">
        <div className="section-heading">
          <span className="section-kicker">1-LINE DROP-IN INTEGRATION</span>
          <h2>Keep your SDK. Change the endpoint.</h2>
          <p>
            Point your existing client at the local session runtime. Your model
            SDK and agent code stay the same.
          </p>
        </div>

        <div className="integration-card">
          <div className="integration-toolbar">
            <div className="integration-tabs" role="tablist" aria-label="Integration examples">
              {snippets.map((snippet) => (
                <button
                  key={snippet.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSnippet.id === snippet.id}
                  onClick={() => {
                    setActiveSnippet(snippet);
                    setCopyStatus("");
                  }}
                >
                  {snippet.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="integration-copy"
              onClick={copySnippet}
            >
              {copyStatus === "Snippet copied." ? (
                <Check size={14} aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              {copyStatus === "Snippet copied." ? "Copied" : "Copy Snippet"}
            </button>
          </div>

          <pre className="integration-code" aria-label={activeSnippet.label}>
            <code>
              {activeSnippet.lines.map((line, index) => (
                <span
                  className={line.changed ? "integration-code-changed" : undefined}
                  key={`${activeSnippet.id}-${index}`}
                >
                  {line.text || "\u00a0"}
                  {"\n"}
                </span>
              ))}
            </code>
          </pre>
          <div className="integration-foot">
            <span>One endpoint line changes. No SDK migration.</span>
            <span className="integration-copy-status" aria-live="polite">
              {copyStatus}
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
      <div className="container max-w-[1160px] mx-auto px-6">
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
            <span>ANNUAL CAPITAL SAVED WITH FAULTPLANE</span>
            <strong>{formatCurrency(annualSavings)} / yr</strong>
            <small>
              Estimate assumes recovered sessions avoid the listed loss. Actual
              savings vary by workload.
            </small>
            <a
              className="button button-dark"
              href="https://faultplane.vercel.app/login"
            >
              Deploy FaultPlane Shield™ <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
