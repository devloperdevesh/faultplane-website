"use client";

import { useState } from "react";

const workloads = [
  {
    id: "coding",
    label: "45-Min Coding Agent",
    description:
      "Use the elapsed run time, provider cost, and token count from a coding-agent run you have measured.",
    durationMinutes: 45,
    estimatedCost: 38.4,
    tokensInRun: 100_000,
    checkpointPercent: 80,
  },
  {
    id: "research",
    label: "Multi-Step Deep Research",
    description:
      "Model a research task with long context and multiple tool calls using your own workload data.",
    durationMinutes: 90,
    estimatedCost: 72,
    tokensInRun: 240_000,
    checkpointPercent: 65,
  },
  {
    id: "swarm",
    label: "High-Concurrency Tool Swarm",
    description:
      "Enter per-task values and account for concurrency separately when validating your deployment.",
    durationMinutes: 30,
    estimatedCost: 21.6,
    tokensInRun: 300_000,
    checkpointPercent: 92,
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
  const replayPercent = 100 - checkpointPercent;
  const durationAvoided = Math.round(durationMinutes * fraction);
  const costAvoided = estimatedCost * fraction;
  const tokensInCheckpoint = Math.round(tokensInRun * fraction);

  function selectWorkload(item: (typeof workloads)[number]) {
    setWorkloadId(item.id);
    setDurationMinutes(item.durationMinutes);
    setEstimatedCost(item.estimatedCost);
    setTokensInRun(item.tokensInRun);
    setCheckpointPercent(item.checkpointPercent);
  }

  return (
    <section className="benchmark-explorer" aria-labelledby="benchmark-title">
      <div className="benchmark-heading">
        <span className="section-kicker">INTERACTIVE WORKLOAD MODEL</span>
        <h2 id="benchmark-title" className="tracking-[-0.03em]">
          Compare a restart with a checkpointed recovery path.
        </h2>
        <p>
          Enter measured workload values and an assumed checkpoint position.
          Results project interruption exposure from those inputs; use
          workload observations to tune the model.
        </p>
      </div>

      <div className="benchmark-tabs" role="group" aria-label="Choose a workload">
        {workloads.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={workloadId === item.id}
            onClick={() => selectWorkload(item)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="benchmark-description">{workload.description}</p>

      <div className="benchmark-layout items-stretch">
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

        <div className="benchmark-results-frame">
          <div className="benchmark-results" aria-live="polite">
            <div className="benchmark-chart">
              <div className="benchmark-chart-heading">
                <span>MODELED WORK TO REPLAY</span>
                <span>ILLUSTRATIVE</span>
              </div>
              <div className="benchmark-bar-row">
                <div className="benchmark-bar-label">
                  <span className="benchmark-bar-dot benchmark-bar-dot-coral" />
                  <span>Without FaultPlane · Full restart</span>
                  <strong className="tabular-nums">100%</strong>
                </div>
                <div
                  className="benchmark-bar-track"
                  role="progressbar"
                  aria-label="Work to replay after a full restart"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={100}
                >
                  <div
                    className="benchmark-bar-fill benchmark-bar-fill-coral transition-all duration-500"
                    style={{ width: "100%" }}
                  />
                </div>
              </div>
              <div className="benchmark-bar-row">
                <div className="benchmark-bar-label">
                  <span className="benchmark-bar-dot benchmark-bar-dot-green" />
                  <span>With FaultPlane · Checkpointed resume</span>
                  <strong className="tabular-nums">{replayPercent}%</strong>
                </div>
                <div
                  className="benchmark-bar-track"
                  role="progressbar"
                  aria-label="Modeled work remaining to replay after checkpoint"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={replayPercent}
                >
                  <div
                    className="benchmark-bar-fill benchmark-bar-fill-green transition-all duration-500"
                    style={{ width: `${replayPercent}%` }}
                  />
                </div>
              </div>
              <div className="benchmark-work-saved">
                <span>Checkpoint coverage</span>
                <strong className="tabular-nums">{checkpointPercent}%</strong>
              </div>
            </div>

            <div className="benchmark-result-stats">
              <div className="benchmark-result-stat">
                <span>Modeled time saved</span>
                <strong className="tabular-nums">{durationAvoided} min</strong>
              </div>
              <div className="benchmark-result-stat">
                <span>Estimated retry cost avoided</span>
                <strong className="tabular-nums">
                  {costAvoided.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 2,
                  })}
                </strong>
              </div>
              <div className="benchmark-result-stat">
                <span>Tokens in modeled checkpoint</span>
                <strong className="tabular-nums">{tokensInCheckpoint.toLocaleString("en-US")}</strong>
              </div>
            </div>
            <p>
              This arithmetic assumes the checkpoint is valid and resumable
              for your protocol and workload. Starter scenarios project
              potential savings; adjust them to match observed workload data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
