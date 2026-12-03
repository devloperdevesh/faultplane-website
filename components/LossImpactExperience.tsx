"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Activity, AlertTriangle, Check, CheckCircle2, Shield, RotateCcw } from "lucide-react";
import Link from "next/link";

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

export function LossImpactExperience() {
  const [failures, setFailures] = useState(4);
  const [downtime, setDowntime] = useState(2);
  const [costPerHour, setCostPerHour] = useState(500);
  const reducedMotion = useReducedMotion();
  const estimatedLoss = failures * downtime * costPerHour;

  const stages = [
    { title: "Workload running", detail: "Requests are being processed.", icon: Activity },
    { title: "Failure signal", detail: "An infrastructure issue is observed.", icon: AlertTriangle },
    { title: "Policy evaluation", detail: "A configured response is selected.", icon: Shield },
    { title: "Recovery path", detail: "The runtime can track the response.", icon: RotateCcw },
  ];

  return (
    <>
      <section className="section loss-experience scroll-mt-24" id="loss-calculator">
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="section-heading">
            <span className="section-kicker">THE COST OF FAILURE</span>
            <h2>Put an estimate on downtime.</h2>
            <p>
              Model the potential monthly impact of interruptions in your own
              workload. Adjust the assumptions to match your environment.
            </p>
          </div>

          <div className="loss-grid items-stretch">
            <div className="loss-controls h-full">
              <label className="loss-field">
                <span>Failures per month <strong>{failures}</strong></span>
                <input type="range" min="1" max="30" value={failures}
                  onChange={(event) => setFailures(Number(event.target.value))} />
                <small>How many incidents do you expect in a month?</small>
              </label>

              <label className="loss-field">
                <span>Downtime per failure <strong>{downtime} hr</strong></span>
                <input type="range" min="0.25" max="12" step="0.25" value={downtime}
                  onChange={(event) => setDowntime(Number(event.target.value))} />
                <small>Estimated downtime for each incident.</small>
              </label>

              <label className="loss-field">
                <span>Impact per downtime hour <strong>{money(costPerHour)}</strong></span>
                <input type="range" min="50" max="10000" step="50" value={costPerHour}
                  onChange={(event) => setCostPerHour(Number(event.target.value))} />
                <small>Include your own estimated operational and business impact.</small>
              </label>
            </div>

            <div className="loss-result h-full" aria-live="polite">
              <span className="loss-result-label">ESTIMATED MONTHLY IMPACT</span>
              <motion.div
                key={estimatedLoss}
                initial={reducedMotion ? false : { opacity: 0.6, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="loss-total"
              >
                {money(estimatedLoss)}
              </motion.div>
              <p>
                {failures} incidents × {downtime} hours × {money(costPerHour)} per hour.
              </p>
              <div className="loss-result-note">
                <AlertTriangle size={18} />
                <span>
                  Scenario impact calculated from the inputs shown.
                </span>
              </div>
              <Link className="button button-dark" href="/quickstart">
                Explore the runtime <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted loss-demo scroll-mt-24" id="failure-story">
        <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="section-heading">
            <span className="section-kicker">FAILURE → RESPONSE</span>
            <h2>See the resilience control loop.</h2>
            <p>
              An interactive walkthrough of FaultPlane&apos;s recovery concepts.
              Scenario values are modeled examples; actual outcomes depend on
              your workload and deployment.
            </p>
          </div>

          <div className="loss-demo-panel">
            <div className="loss-demo-top">
              <span>FAULTPLANE / LOSS-IMPACT SCENARIO</span>
              <span className="loss-demo-indicator"><span /> ANIMATED DEMO</span>
            </div>
            <div className="loss-stage-grid items-stretch">
              {stages.map((stage, index) => {
                const Icon = stage.icon;
                return (
                  <motion.article
                    key={stage.title}
                    className="loss-stage h-full flex flex-col justify-between"
                    initial={reducedMotion ? false : { opacity: 0.45, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.12 }}
                  >
                    <span className="loss-stage-number">0{index + 1}</span>
                    <div className="loss-stage-icon"><Icon size={21} /></div>
                    <h3>{stage.title}</h3>
                    <p>{stage.detail}</p>
                    {index < stages.length - 1 && <span className="loss-stage-arrow">→</span>}
                  </motion.article>
                );
              })}
            </div>
            <div className="loss-demo-footer">
              <CheckCircle2 size={18} />
              <span>
                Intended flow: observe a signal → represent runtime state →
                select policy → inspect the response.
              </span>
              <Link href="/failure-lab">Open Failure Lab <ArrowRight size={14} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function PricingRoadmap() {
  const tiers = [
    {
      label: "DEVELOPER SANDBOX",
      title: "Developer Sandbox",
      price: "$0",
      description:
        "Test live session recovery on a single GPU or local cluster before deploying to production.",
      features: [
        "Single-node live failover",
        "Runtime health and recovery telemetry",
        "1-line endpoint integration",
        "Community Slack access",
      ],
      cta: "Start Sandbox",
      href: "https://faultplane.vercel.app/signup",
      featured: false,
    },
    {
      label: "PRODUCTION",
      title: "FaultPlane Shield™ Pro",
      price: "$299/mo + $29/node",
      description:
        "Full production continuity powered by our proprietary Rust & Linux eBPF/XDP kernel engine.",
      features: [
        "Open-source failover benchmarks for local state transitions",
        "eBPF/XDP kernel-level overload & flood protection",
        "Runaway agent token-cap guard ($/hr limits)",
        "Hosted Control Plane & live checkpoint HUD",
        "Self-Serve Fleet Console + Priority Slack/Email Support",
      ],
      cta: "Deploy Shield™ Pro",
      href: "https://faultplane.vercel.app/signup?plan=shield-pro",
      featured: true,
    },
    {
      label: "DEDICATED",
      title: "Enterprise Dedicated",
      price: "Custom / $2,500+ mo",
      description:
        "Dedicated kernel-tuned infrastructure for high-scale AI labs and multi-region GPU clusters.",
      features: [
        "Multi-region GPU cluster continuity",
        "Custom eBPF/XDP policies & air-gapped VPC",
        "Audit and access-control options defined per deployment",
        "Direct Systems Engineer Support & Custom SLA",
      ],
      cta: "Book Enterprise Pilot",
      href: "mailto:deveshchauhan00001@gmail.com?subject=FaultPlane%20Enterprise%20Pilot",
      featured: false,
    },
  ];

  return (
    <section className="section pricing-roadmap scroll-mt-24" id="pricing">
      <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="section-heading">
          <span className="section-kicker">SESSION CONTINUITY PLANS</span>
          <h2>Start with a pilot. Scale to production.</h2>
          <p>
            Validate session recovery in your environment, then deploy the
            kernel engine with the support and controls your fleet needs.
          </p>
        </div>

        <div
          className="pricing-grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
          style={{ alignItems: "stretch", gap: "24px" }}
        >
          {tiers.map((tier) => (
            <article
              key={tier.title}
              className={`pricing-card flex flex-col justify-between h-full${tier.featured ? " pricing-featured logo-spectrum-card" : ""}`}
            >
              <span className="fp-card-accent" aria-hidden="true" />
              {tier.featured ? (
                <span className="pricing-featured-ribbon">
                  PRODUCTION PLAN
                </span>
              ) : (
                <span className="pricing-status">{tier.label}</span>
              )}
              <h3 className={tier.featured ? "metric-highlight-blue" : undefined}>
                {tier.title}
              </h3>
              <p className="pricing-price">{tier.price}</p>
              <p>{tier.description}</p>
              <ul className="pricing-feature-list">
                {tier.features.map((feature) => (
                  <li key={feature}>
                    <Check className="pricing-feature-check" size={15} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                className="button button-dark pricing-cta mt-auto"
                href={tier.href}
                target={tier.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  tier.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
              >
                {tier.cta} <ArrowRight size={15} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
