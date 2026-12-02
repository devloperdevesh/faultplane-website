"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import useCopyFeedback from "./useCopyFeedback";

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

  return (
    <section className="policy-generator" aria-labelledby="policy-title">
      <div className="policy-generator-heading">
        <span className="section-kicker">POLICY PLANNING</span>
        <h2 id="policy-title" className="tracking-[-0.03em]">
          Sketch a runtime policy.
        </h2>
        <p>
          Adjust the example below to discuss policy choices with your team.
          The current daemon reads environment configuration; it does not load
          this YAML file as a runtime config.
        </p>
      </div>

      <div className="policy-generator-layout">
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
          <pre>
            <code>{policy}</code>
          </pre>
          <button
            className={copied ? "is-copied" : ""}
            type="button"
            onClick={copyPolicy}
          >
            {copied ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            {copied ? "✓ Copied" : "Copy example"}
          </button>
          <p aria-live="polite">{error || (copied ? "Policy copied." : "")}</p>
        </div>
      </div>
    </section>
  );
}
