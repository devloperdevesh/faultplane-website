"use client";

import { useState } from "react";

const workloads = [
  {
    id: "coding",
    label: "45-Min Coding Agent",
    description:
      "Use the elapsed run time, provider cost, and token count from a coding-agent run you have measured.",
  },
  {
    id: "research",
    label: "Multi-Step Deep Research",
    description:
      "Model a research task with long context and multiple tool calls using your own workload data.",
  },
  {
    id: "swarm",
    label: "High-Concurrency Tool Swarm",
    description:
      "Enter per-task values and account for concurrency separately when validating your deployment.",
  },
] as const;

type WorkloadId = (typeof workloads)[number]["id"];

export default function BenchmarkExplorer() {
  const [workloadId, setWorkloadId] = useState<WorkloadId>("coding");
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [estimatedCost, setEstimatedCost] = useState(38.4);
  const [tokensInRun, setTokensInRun] = useState(100000);
  const [checkpointPercent, setCheckpointPercent] = useState(80);

  const workload = workloads.find(({ id }) => id === workloadId) ?? workloads[0];
  const fraction = checkpointPercent / 100;
  const durationAvoided = Math.round(durationMinutes * fraction);
  const costAvoided = estimatedCost * fraction;
  const tokensInCheckpoint = Math.round(tokensInRun * fraction);

  return (
    <section className="benchmark-explorer" aria-labelledby="benchmark-title">
      <div className="benchmark-heading">
        <span className="section-kicker">INTERACTIVE WORKLOAD MODEL</span>
        <h2 id="benchmark-title" className="tracking-[-0.03em]">
          Compare a restart with a checkpointed recovery path.
        </h2>
        <p>
          Enter measured workload values and an assumed checkpoint position.
          Results are arithmetic estimates, not benchmark measurements or a
          guarantee of token continuity.
        </p>
      </div>

      <div className="benchmark-tabs" role="group" aria-label="Choose a workload">
        {workloads.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={workloadId === item.id}
            onClick={() => setWorkloadId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="benchmark-description">{workload.description}</p>

      <div className="benchmark-layout">
        <div className="benchmark-inputs">
          <label>
            Run duration (minutes)
            <input
              type="number"
              min="1"
              max="1440"
              value={durationMinutes}
              onChange={(event) =>
                setDurationMinutes(Math.max(1, Number(event.currentTarget.value) || 1))
              }
            />
          </label>
          <label>
            Estimated inference cost per run (USD)
            <input
              type="number"
              min="0"
              step="0.01"
              value={estimatedCost}
              onChange={(event) =>
                setEstimatedCost(Math.max(0, Number(event.currentTarget.value) || 0))
              }
            />
          </label>
          <label>
            Tokens produced in the run
            <input
              type="number"
              min="0"
              step="1000"
              value={tokensInRun}
              onChange={(event) =>
                setTokensInRun(Math.max(0, Number(event.currentTarget.value) || 0))
              }
            />
          </label>
          <label>
            Work covered by the last valid checkpoint ({checkpointPercent}%)
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={checkpointPercent}
              onChange={(event) =>
                setCheckpointPercent(Number(event.currentTarget.value))
              }
            />
          </label>
          <small>
            The starter values are illustrative. Replace them with measured
            values from your workload.
          </small>
        </div>

        <div className="benchmark-results" aria-live="polite">
          <div>
            <span>Potential work not replayed</span>
            <strong>{durationAvoided} min</strong>
          </div>
          <div>
            <span>Estimated retry cost avoided</span>
            <strong>
              {costAvoided.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 2,
              })}
            </strong>
          </div>
          <div>
            <span>Tokens inside the modeled checkpoint</span>
            <strong>{tokensInCheckpoint.toLocaleString("en-US")}</strong>
          </div>
          <p>
            These values assume the checkpoint is valid and resumable for your
            protocol and workload. Validate that behavior in staging.
          </p>
        </div>
      </div>
    </section>
  );
}
