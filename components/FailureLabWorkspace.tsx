"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

type SimulationState =
  | "IDLE"
  | "RUNNING"
  | "DEGRADED"
  | "RECOVERING"
  | "ACTIVE_RESILIENT";

type TerminalLog = {
  id: number;
  level: "system" | "warning" | "success" | "info";
  message: string;
  time: string;
};

const initialLog: TerminalLog = {
  id: 0,
  level: "system",
  message: "FaultPlane browser simulation ready. Waiting for a worker failure scenario.",
  time: "--:--:--",
};

const stateColors: Record<SimulationState, string> = {
  IDLE: "var(--fp-muted)",
  RUNNING: "var(--fp-blue)",
  DEGRADED: "var(--fp-red)",
  RECOVERING: "var(--fp-blue)",
  ACTIVE_RESILIENT: "var(--fp-green)",
};

export default function FailureLabWorkspace() {
  const [simulationState, setSimulationState] =
    useState<SimulationState>("IDLE");
  const [latency, setLatency] = useState("—");
  const [traffic, setTraffic] = useState("100%");
  const [logs, setLogs] = useState<TerminalLog[]>([initialLog]);
  const [progress, setProgress] = useState(0);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const nextLogId = useRef(1);
  const running = simulationState !== "IDLE" &&
    simulationState !== "ACTIVE_RESILIENT";

  const appendLog = useCallback(
    (level: TerminalLog["level"], message: string) => {
      setLogs((previous) =>
        [
          ...previous,
          {
            id: nextLogId.current++,
            level,
            message,
            time: new Date().toLocaleTimeString(),
          },
        ].slice(-7)
      );
    },
    []
  );

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const triggerSimulation = () => {
    if (simulationState !== "IDLE") return;

    clearTimers();
    setSimulationState("RUNNING");
    setLatency("Measuring…");
    setTraffic("100%");
    setProgress(12);
    appendLog("info", "Demo scenario started: AI workload is active.");

    timers.current.push(
      setTimeout(() => {
        setSimulationState("DEGRADED");
        setLatency("Simulated degradation");
        setTraffic("42% simulated impact");
        setProgress(38);
        appendLog(
          "warning",
          "SIMULATED EVENT: node degradation detected in the demo timeline."
        );
      }, 1800)
    );

    timers.current.push(
      setTimeout(() => {
        setSimulationState("RECOVERING");
        setLatency("Recovery in progress");
        setProgress(70);
        appendLog(
          "info",
          "DEMO RECOVERY: evaluating the configured recovery path."
        );
      }, 4000)
    );

    timers.current.push(
      setTimeout(() => {
        setSimulationState("ACTIVE_RESILIENT");
        setLatency("Demo complete");
        setTraffic("100% simulated recovery");
        setProgress(100);
        appendLog(
          "success",
          "DEMO COMPLETE: simulated recovery sequence finished. No live kernel action was performed."
        );
      }, 6200)
    );
  };

  const resetSimulation = () => {
    clearTimers();
    setSimulationState("IDLE");
    setLatency("—");
    setTraffic("100%");
    setProgress(0);
    setLogs([
      {
        id: nextLogId.current++,
        level: "system",
        message: "Demo reset. Waiting for the next simulation.",
        time: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const logColor = (level: TerminalLog["level"]) => {
    if (level === "warning") return "var(--fp-red)";
    if (level === "success") return "var(--fp-green)";
    if (level === "info") return "var(--fp-blue)";
    return "var(--fp-muted)";
  };

  const traceStages = [
    ["Workload stream initialized", "Browser demo is standing by."],
    ["Worker degradation detected", "Simulated transport fault observed."],
    ["Recovery path evaluated", "Configured demo recovery is in progress."],
    ["Stream marked resilient", "Simulated delivery returns to 100%."],
  ];
  const activeStageByState: Record<SimulationState, number> = {
    IDLE: 0,
    RUNNING: 0,
    DEGRADED: 1,
    RECOVERING: 2,
    ACTIVE_RESILIENT: 3,
  };
  const completedStageByState: Record<SimulationState, number> = {
    IDLE: -1,
    RUNNING: -1,
    DEGRADED: 0,
    RECOVERING: 1,
    ACTIVE_RESILIENT: 3,
  };

  return (
    <section
      className="section section-muted scroll-mt-24"
      id="failure-lab"
      style={{
        padding: "clamp(40px, 5vw, 64px) 0",
        background: "var(--fp-surface)",
      }}
    >
      <div className="container">
        <div
          className="section-heading"
          style={{ textAlign: "left", marginBottom: 32 }}
        >
          <span className="section-kicker" style={{ color: "var(--fp-blue)" }}>
            WORKER FAILURE SCENARIO
          </span>
          <h2
            style={{
              fontSize: "clamp(26px, 4vw, 36px)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              marginTop: 10,
            }}
          >
            Inspect the transport recovery sequence.
          </h2>
          <p
            style={{
              maxWidth: 650,
              margin: "12px 0 0",
              color: "var(--fp-muted)",
              lineHeight: 1.7,
            }}
          >
            Run a browser-based node-degradation scenario and inspect its
            simulated state transitions. No host process or kernel is affected.
          </p>
        </div>

        <div
          className="failure-lab-grid grid grid-cols-1 lg:grid-cols-12 items-stretch"
          style={{ gap: 20, alignItems: "stretch" }}
        >
          <div
            className="lg:col-span-6 h-full flex flex-col justify-between"
            style={{
              minWidth: 0,
              background: "var(--fp-card, #fff)",
              color: "var(--fp-text, #111827)",
              border: "1px solid var(--fp-border)",
              padding: "clamp(18px, 3vw, 28px)",
              borderRadius: 14,
              boxShadow: "var(--fp-shadow)",
            }}
          >
            <div
              className="failure-lab-terminal lg:col-span-6"
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                alignItems: "center",
                marginBottom: 18,
                flexWrap: "wrap",
              }}
            >
              <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>
                Worker Failure Scenario
              </h3>
              <span
                style={{
                  fontSize: 10,
                  border: "1px solid var(--fp-border)",
                  padding: "5px 8px",
                  borderRadius: 20,
                  whiteSpace: "nowrap",
                }}
              >
                TRANSPORT FAULT TRACE
              </span>
            </div>

            {[
              ["Simulation state", simulationState],
              ["Latency measurement", latency],
              ["Traffic delivery", traffic],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  padding: "13px 12px",
                  marginBottom: 10,
                  background: "var(--fp-surface)",
                  border: "1px solid var(--fp-border)",
                  borderRadius: 8,
                }}
              >
                <span style={{ fontSize: 12, color: "var(--fp-muted)" }}>
                  {label}
                </span>
                <strong
                  style={{
                    fontSize: 12,
                    fontFamily:
                      "var(--font-jetbrains-mono), ui-monospace, monospace",
                    textAlign: "right",
                    overflowWrap: "anywhere",
                    color:
                      label === "Simulation state"
                        ? stateColors[simulationState]
                        : "var(--fp-text, #111827)",
                  }}
                >
                  {value}
                </strong>
              </div>
            ))}

            <div style={{ margin: "18px 0 8px" }}>
              <div
                className="h-full flex flex-col justify-between"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 11,
                  color: "var(--fp-muted)",
                  marginBottom: 8,
                }}
              >
                <span>Scenario progress</span>
                <span>{progress}%</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Simulation progress"
                style={{
                  height: 6,
                  overflow: "hidden",
                  background: "var(--fp-border)",
                  borderRadius: 99,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${progress}%`,
                    background: "var(--fp-blue)",
                    borderRadius: 99,
                    transition: "width 350ms ease",
                  }}
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "stretch",
                gap: 12,
                marginTop: 20,
              }}
            >
              <button
                type="button"
                onClick={triggerSimulation}
                disabled={simulationState !== "IDLE"}
                className="button-dark fp-simulation-button"
                style={{
                  flex: "1 1 220px",
                  minHeight: 44,
                  opacity: simulationState !== "IDLE" ? 0.55 : 1,
                  cursor: simulationState !== "IDLE" ? "not-allowed" : "pointer",
                }}
              >
                {simulationState === "IDLE"
                  ? "Simulate Primary Worker Crash"
                  : running
                    ? "Simulation Running…"
                    : "Simulation Complete"}
              </button>
              <button
                type="button"
                onClick={resetSimulation}
                className="button-light fp-simulation-reset"
                style={{ minHeight: 44, padding: "0 20px" }}
              >
                Reset
              </button>
            </div>

            <p
              style={{
                fontSize: 11,
                color: "var(--fp-muted)",
                lineHeight: 1.6,
                marginTop: 12,
              }}
            >
              Simulated state only. No live host process is affected.
            </p>
          </div>

          <div
            className="failure-lab-console"
            style={{
              minWidth: 0,
              background: "var(--fp-dark)",
              border: "1px solid var(--fp-dark-2)",
              padding: "20px",
              borderRadius: 14,
              fontFamily:
                "var(--font-jetbrains-mono), ui-monospace, monospace",
              minHeight: 330,
              boxShadow: "0 20px 45px rgba(0,0,0,0.16)",
              color: "var(--fp-soft, #cbd5e1)",
            }}
          >
            <div
              className="failure-lab-console-header"
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 10,
                paddingBottom: 14,
                marginBottom: 16,
                borderBottom: "1px solid #263244",
              }}
            >
              <span className="failure-lab-console-title">
                FAULTPLANE <span>/</span> FAILURE LAB
              </span>
              <div className="failure-lab-console-state">
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: stateColors[simulationState],
                    display: "inline-block",
                  }}
                />
                <span style={{ fontSize: 10, color: "#94a3b8" }}>
                  {simulationState}
                </span>
              </div>
            </div>

            <div className="failure-lab-console-section-label">
              SIMULATED RECOVERY TRACE
              <span>Browser scenario · no host process affected</span>
            </div>
            <div
              className="failure-lab-console-trace"
              role="list"
              aria-label="Simulated worker failure and recovery steps"
            >
              {traceStages.map(([title, detail], index) => {
                const isComplete = index <= completedStageByState[simulationState];
                const isActive =
                  simulationState !== "ACTIVE_RESILIENT" &&
                  index === activeStageByState[simulationState];
                const stageClass = isComplete
                  ? "is-complete"
                  : isActive
                    ? "is-active"
                    : "is-waiting";
                const stageStatus = isComplete
                  ? "DONE"
                  : isActive
                    ? simulationState === "IDLE"
                      ? "READY"
                      : "LIVE"
                    : "WAITING";

                return (
                  <div
                    className={`failure-lab-trace-step ${stageClass}`}
                    key={title}
                    role="listitem"
                  >
                    <span className="failure-lab-trace-marker" aria-hidden="true" />
                    <span className="failure-lab-trace-copy">
                      <strong>{title}</strong>
                      <small>{detail}</small>
                    </span>
                    <span className="failure-lab-trace-status">{stageStatus}</span>
                  </div>
                );
              })}
            </div>

            <div
              className="failure-lab-console-output"
              aria-live="polite"
              aria-label="Simulation terminal output"
            >
              <span className="failure-lab-console-output-label">LATEST EVENT</span>
              {logs.slice(-2).map((log) => (
                <div
                  className={`failure-lab-console-log is-${log.level}`}
                  key={log.id}
                  style={{ color: logColor(log.level) }}
                >
                  <span>[{log.time}]</span>
                  {log.message}
                </div>
              ))}
            </div>

            <div className="failure-lab-console-footer">
              <span>
                <i aria-hidden="true" />
                DETERMINISTIC BROWSER SIMULATION
              </span>
              <code>go run ./cmd/daemon</code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
