"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Play,
  RotateCcw,
} from "lucide-react";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import InnerPageCTA from "@/components/InnerPageCTA";
import CopyCommand from "@/components/CopyCommand";
import EditorialPageHero from "@/components/EditorialPageHero";

const events = [
  {
    number: "01",
    label: "SIMULATED SIGNAL",
    title: "Upstream failure scenario selected",
    source: "browser/demo",
    detail: "The page advances an illustrative browser-only failure timeline.",
  },
  {
    number: "02",
    label: "EXAMPLE STATE",
    title: "Checkpoint state reviewed",
    source: "example/checkpoint",
    detail: "Example checkpoint boundary for the simulated stream.",
  },
  {
    number: "03",
    label: "POLICY",
    title: "Recovery choice illustrated",
    source: "example/policy",
    detail: "A sample policy selects a hypothetical healthy endpoint.",
  },
  {
    number: "04",
    label: "SIMULATED RECOVERY",
    title: "Example handoff sequence completes",
    source: "browser/demo",
    detail: "Browser-rendered handoff preview shows the selected recovery policy.",
  },
];

export default function FailureLabPage() {
  const [active, setActive] = useState(-1);
  const [running, setRunning] = useState(false);

  function runSimulation() {
    setRunning(true);
    setActive(-1);

    let current = 0;

    const timer = window.setInterval(() => {
      setActive(current);
      current += 1;

      if (current >= events.length) {
        window.clearInterval(timer);
        window.setTimeout(() => setRunning(false), 350);
      }
    }, 650);
  }

  function reset() {
    setActive(-1);
    setRunning(false);
  }

  return (
    <>
      <SiteNav />
      <main className="w-full max-w-[100vw] overflow-x-clip editorial-page">
      <EditorialPageHero
        eyebrow="FAILURE LAB"
        title={
          <>
            Watch the runtime{" "}
            <span className="editorial-accent editorial-accent-green">
              respond to change.
            </span>
          </>
        }
        description="Trigger an illustrative infrastructure condition and follow the browser-rendered timeline from signal detection through checkpoint and worker handoff."
        visual="network"
        primaryAction={{ href: "#failure-simulator", label: "Run the simulation" }}
        secondaryAction={{ href: "/architecture", label: "Review architecture" }}
      />

      <section className="section scroll-mt-24" id="failure-simulator">
        <div className="container lab-shell">
          <div className="lab-top">
            <div>
              <span className="section-label">ILLUSTRATIVE BROWSER SIMULATION</span>
              <h2>Network degradation</h2>
              <p>
                Follow the browser-rendered network-degradation timeline from
                signal detection through checkpoint and worker handoff.
              </p>
            </div>

            <button
              className="button button-dark"
              onClick={runSimulation}
              disabled={running}
            >
              <Play size={15} />
              {running ? "Running..." : "Trigger event"}
            </button>
          </div>

          <div className="lab-timeline items-stretch">
            {events.map((event, index) => {
              const complete = active >= index;

              return (
                <div
                  className={`lab-step ${complete ? "done" : ""}`}
                  key={event.number}
                >
                  <div className="lab-step-icon">
                    {complete ? (
                      <CheckCircle2 size={17} />
                    ) : (
                      <span>{event.number}</span>
                    )}
                  </div>

                  <div>
                    <span>{event.label}</span>

                    <h3>{event.title}</h3>

                    <code>{event.source}</code>

                    <p>{event.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lab-console">
            <div className="console-head">
              <span>EVENT STREAM</span>
              <span>{active >= 0 ? "LIVE" : "READY"}</span>
            </div>

            <div className="console-body">
              {active < 0 ? (
                <div className="console-empty">
                  Press “Trigger event” to start the runtime simulation.
                </div>
              ) : (
                events.slice(0, active + 1).map((event) => (
                  <div className="console-line" key={event.number}>
                    <span>›</span>
                    <b>{event.label.toLowerCase()}</b>
                    {event.title.toLowerCase()}
                    <code>{event.source}</code>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="lab-bottom">
            <button className="text-button" onClick={reset}>
              <RotateCcw size={14} />
              Reset
            </button>

            <Link className="text-button" href="/architecture">
              How the runtime works
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft scroll-mt-24">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">THE CONTROL LOOP</span>
            <h2>Signal in. Recovery out.</h2>
            <p>
              FaultPlane keeps infrastructure events, runtime state, policy,
              recovery, and telemetry connected in one observable path.
            </p>
          </div>

          <div className="developer-grid items-stretch">
            <div className="dev-card h-full flex flex-col justify-between p-6">
              <span className="card-number">01</span>
              <h3>Observe</h3>
              <p>
                Infrastructure conditions enter the runtime as explicit events.
              </p>
            </div>

            <div className="dev-card h-full flex flex-col justify-between p-6">
              <span className="card-number">02</span>
              <h3>Decide</h3>
              <p>
                Runtime state is evaluated against the configured resilience
                policy.
              </p>
            </div>

            <div className="dev-card h-full flex flex-col justify-between p-6">
              <span className="card-number">03</span>
              <h3>Recover</h3>
              <p>
                The selected action runs and its result remains observable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-code-panel">
        <div>
          <span className="docs-eyebrow">RUN THE LOCAL SIMULATOR</span>
          <h2>Inspect workflow checkpoint restoration.</h2>
          <p>
            The local Go simulator demonstrates workflow checkpoint
            restoration after a simulated agent stop. Shield deployments apply
            eBPF/XDP policies on supported Linux hosts.
          </p>
        </div>
        <CopyCommand
          language="shell"
          command="go run ./data-plane/agent_sim"
        />
      </section>

      <InnerPageCTA
        title="Run the runtime yourself."
        description="Clone FaultPlane and inspect the control loop on your own infrastructure."
        additionalLink={{ href: "/quickstart", label: "Open Quickstart" }}
      />
      </main>
      <Footer />
    </>
  );
}