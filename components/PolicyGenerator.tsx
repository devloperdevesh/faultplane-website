"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import useCopyFeedback from "./useCopyFeedback";
import { renderHighlightedCode } from "./CopyCommand";

export default function PolicyGenerator() {
  const [spendLimit, setSpendLimit] = useState(50);
  const [failoverMode, setFailoverMode] = useState<"hot-swap" | "warm">("warm");
  const [floodGuard, setFloodGuard] = useState(true);
  const { copied, error, copyToClipboard } = useCopyFeedback();

  const policy = `# Planning example; confirm supported keys for your runtime release.
policy:
  token_spend_limit_usd_per_hour: ${spendLimit}
  standby_failover_mode: ${failoverMode}
  ebpf_xdp_flood_guard: ${floodGuard}`;

  async function copyPolicy() {
    await copyToClipboard(
      policy,
      "Copy failed. Select the policy and copy it manually.",
    );
  }

  const copiedLabel = copied ? "✓ Copied" : "Copy example";

  return (
    <section className="policy-generator" aria-labelledby="policy-title">
      <div className="policy-generator-heading">
        <span className="section-kicker">POLICY PLANNING</span>
        <h2 id="policy-title" className="tracking-[-0.03em]">
          Sketch a runtime policy.
        </h2>
        <p>
          Adjust the example below to plan spend caps and discuss policy
          choices. Configure the current daemon through environment variables;
          use the YAML output as a policy template for review or automation.
        </p>
      </div>

      <div className="policy-generator-layout items-stretch">
        <div className="policy-generator-controls">
          <label>
            Maximum token spend (USD / hour)
            <input
              type="number"
              min="1"
              step="1"
              value={spendLimit}
              onChange={(event) =>
                setSpendLimit(Math.max(1, Number(event.currentTarget.value) || 1))
              }
            />
          </label>
          <label>
            Standby mode
            <select
              value={failoverMode}
              onChange={(event) => {
                const nextMode = event.currentTarget.value;
                setFailoverMode(nextMode === "hot-swap" ? nextMode : "warm");
              }}
            >
              <option value="hot-swap">Hot-swap</option>
              <option value="warm">Warm</option>
            </select>
          </label>
          <label className="policy-guard-toggle">
            <input
              type="checkbox"
              checked={floodGuard}
              onChange={(event) => setFloodGuard(event.currentTarget.checked)}
            />
            eBPF / XDP flood guard
          </label>
        </div>

        <div className="policy-code-panel">
          <div className="policy-code-toolbar">
            <span className="policy-code-window-controls" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="policy-code-language">YAML · Planning example</span>
            <button
              className={copied ? "is-copied" : ""}
              type="button"
              onClick={copyPolicy}
              aria-label={copied ? "Policy copied" : "Copy policy example"}
            >
              {copied ? (
                <Check size={14} aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              {copiedLabel}
            </button>
          </div>
          <pre className="w-full max-w-full min-w-0 overflow-x-auto text-xs sm:text-sm">
            <code>{renderHighlightedCode(policy)}</code>
          </pre>
          <p aria-live="polite">{error || (copied ? "Policy copied." : "")}</p>
        </div>
      </div>
    </section>
  );
}
