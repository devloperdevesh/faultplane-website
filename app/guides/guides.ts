export type GuideSection = {
  heading: string;
  paragraphs: string[];
  points?: string[];
};

export type EngineeringGuide = {
  slug: string;
  category: string;
  readingTime: string;
  title: string;
  titleAccent: string;
  titleAccentTone: "blue" | "red" | "yellow" | "green";
  summary: string;
  code: {
    language: string;
    title: string;
    command: string;
    note: string;
  };
  sections: GuideSection[];
};

export const engineeringGuides: EngineeringGuide[] = [
  {
    slug: "spot-gpu-preemptions-ai-agents",
    category: "Engineering",
    readingTime: "6 mins read",
    title: "How to Stop Spot GPU Preemptions From Killing 40-Minute AI Agent Runs",
    titleAccent: "AI Agent Runs",
    titleAccentTone: "blue",
    summary:
      "A practical checklist for keeping long-running agent work recoverable when a worker disappears.",
    code: {
      language: "shell",
      title: "Run the local workflow recovery demo",
      command: "go run ./cmd/daemon",
      note:
        "The daemon is a local runtime. The command alone does not simulate a Spot preemption or prove end-to-end session recovery.",
    },
    sections: [
      {
        heading: "Treat preemption as a normal failure mode",
        paragraphs: [
          "Spot and preemptible GPU capacity can disappear while an agent is partway through a task. A retry at the HTTP request boundary may start a new model request, but it does not automatically reconstruct the in-memory workflow, open stream, or completed tool work.",
          "Design the run so that worker loss is expected: track a durable task identity, record which work has completed, and make side-effecting tool calls safe to retry or reconcile.",
          "Treat a provider notice as a signal to begin draining, not as proof that a checkpoint is complete. Notices can arrive with little time to spare, and the worker may still be busy flushing output or recording tool results. The orchestrator should own the deadline, decide whether to stop accepting new tasks, and record the last checkpoint that is actually safe to restore.",
          "Separate process recovery from task recovery. Restarting a container or provisioning a replacement GPU restores capacity; it does not establish whether an agent step committed, whether a tool ran, or what the client already received. Those decisions need an explicit task state model rather than assumptions based on process health.",
        ],
      },
      {
        heading: "Keep recovery state close to the transport",
        paragraphs: [
          "Recovery needs more than a healthy replacement GPU. The system must know which worker failed, what stream state was acknowledged, and which standby is eligible. Keep health signals, endpoint selection, and recoverable offsets explicit instead of burying them in application-specific retry code.",
          "Choose the recovery unit before choosing the standby policy. A whole agent task, a model request, a tool invocation, and a streamed response have different replay costs and correctness constraints. Keep these identities separate in telemetry so operators can tell a recovered task from a newly started attempt.",
        ],
        points: [
          "Separate worker health from agent task state.",
          "Record progress at boundaries that can be replayed safely.",
          "Use idempotency keys or deduplication for tool calls with side effects.",
          "Keep secrets and provider credentials in the deployment's normal secret store.",
        ],
      },
      {
        heading: "Exercise the failure path before production",
        paragraphs: [
          "Run controlled worker termination in staging and verify the complete task, not just that a replacement process starts. Measure recovery time in your own topology, inspect duplicate tool activity, and confirm that the result matches the last acknowledged state.",
          "FaultPlane's quickstart simulator demonstrates checkpoint restoration after a simulated crash. It explicitly does not measure token-level loss, so validate token continuity separately with a workload and instrumentation appropriate to your model provider.",
          "Record timestamps for the failure signal, checkpoint selection, standby readiness, first resumed event, and task completion. This breakdown helps locate whether a delay comes from scheduling, state reconstruction, model startup, or application work. Report the measurement window and workload alongside any recovery-time figure.",
        ],
      },
      {
        heading: "A rollout checklist",
        paragraphs: [
          "Start with a canary workload and a known recovery objective. Confirm that your standby has compatible model access, that secrets remain available without copying them into logs, and that your monitoring distinguishes a recovered run from a restarted one. Increase traffic only after these checks pass.",
          "Include a rollback path that returns new work to the established worker pool without discarding in-flight task state. Document who can pause failover, how an operator inspects a stuck task, and which events are retained for audit. These controls matter as much as the happy-path handoff when GPU capacity is constrained.",
        ],
      },
    ],
  },
  {
    slug: "stateless-gateways-live-llm-streams",
    category: "Architecture",
    readingTime: "8 mins read",
    title:
      "Why Stateless API Gateways Drop Live LLM Streams (And How OS Socket Checkpointing Fixes It)",
    titleAccent: "Live LLM Streams",
    titleAccentTone: "red",
    summary:
      "Understand the gap between retrying an HTTP request and recovering a live, stateful stream.",
    code: {
      language: "python",
      title: "Check the local daemon health route",
      command:
        'from urllib.request import urlopen\n\nwith urlopen("http://localhost:8080/health") as response:\n    print(response.read().decode())',
      note:
        "The current public gateway does not register an OpenAI-compatible /v1/chat/completions route. This verified health check is not an LLM SDK integration.",
    },
    sections: [
      {
        heading: "A request retry is not a session restore",
        paragraphs: [
          "A conventional gateway can route a new request to a healthy upstream. When an upstream connection disappears mid-stream, however, the client may already have consumed part of the response and the agent may have moved on to tool execution. Replaying the original request can duplicate work or produce a different continuation.",
          "An agent session spans more than one HTTP exchange: it can include partial server-sent events, acknowledged output, tool-call chunks, and application state. A stateless proxy generally has no authoritative record of that full execution context.",
          "It is useful to distinguish a TCP acknowledgement from an application acknowledgement. TCP confirms delivery to the peer's network stack; it does not prove that the agent persisted a token, displayed it to a user, or committed a tool result. A recovery design should define which layer owns each checkpoint and what the client can safely replay.",
        ],
      },
      {
        heading: "Checkpoint the boundary you can recover",
        paragraphs: [
          "A transport-aware design observes connection transitions and maintains explicit recovery state. It can identify a failed path, choose a healthy standby, and resume only from a checkpoint the system considers safe. The exact boundary depends on the protocol and on what the client and upstream have acknowledged.",
          "A ring buffer can provide a bounded place to retain recent frames or offsets, but it is not automatically a durable workflow database. Define what happens when the buffer wraps, when a process exits before data is committed, and when the replacement worker has a different model or tool context. The recovery contract should state which state is retained and which state must be rebuilt by the application.",
        ],
        points: [
          "Track stream offsets or frame sequence identifiers.",
          "Distinguish generated, transmitted, and client-acknowledged data.",
          "Avoid replaying side effects unless the operation is idempotent.",
          "Expose a clear policy for stale or incomplete checkpoints.",
        ],
      },
      {
        heading: "Why the operating-system boundary matters",
        paragraphs: [
          "Application-level retry libraries know the requests their SDK sends. An OS-boundary runtime can observe socket and worker health beneath a particular agent framework, which can reduce the need to rewrite each application around a new workflow abstraction.",
          "That placement does not remove the need for application semantics. Authentication, tool idempotency, provider behavior, and the correctness of a restored checkpoint remain important and must be tested for each deployment.",
          "The operating system can report that a connection closed or stalled, but it cannot infer every business-level commit from packet state alone. An application still needs to decide whether an operation is repeatable and how to reconcile an external side effect. Keep transport recovery and task orchestration as cooperating layers with a documented boundary.",
        ],
      },
      {
        heading: "Validate, do not assume",
        paragraphs: [
          "Use a failure lab or staging environment to break an upstream connection during a real stream. Record the last acknowledged event, confirm how the replacement is selected, and compare the resumed task with a clean control run. A handoff-latency measurement alone is not proof of end-to-end token continuity.",
          "Test more than one cut point: before the first event, between events, during a tool call, and after the tool succeeds but before its result is persisted. For each case, verify the client-visible transcript, side effects, and final task state. Keep a negative test where recovery is deliberately refused because the checkpoint is ambiguous; safe failure is preferable to silently replaying work.",
        ],
      },
    ],
  },
  {
    slug: "kernel-token-caps-runaway-agents",
    category: "Best Practices",
    readingTime: "5 mins read",
    title:
      "Enforcing Kernel-Level Token Caps Before Runaway Agent Loops Burn Your API Budget",
    titleAccent: "Token Caps",
    titleAccentTone: "yellow",
    summary:
      "Layer spend limits, runtime policy, and observability to contain runaway agent work.",
    code: {
      language: "yaml",
      title: "Policy planning sketch",
      command:
        "# Planning example only; the current daemon does not load this YAML file.\npolicy:\n  token_spend_limit_usd_per_hour: 50\n  standby_failover_mode: warm\n  ebpf_xdp_flood_guard: true",
      note:
        "Confirm the supported policy schema and enforcement behavior for your runtime release before applying a production limit.",
    },
    sections: [
      {
        heading: "Define a budget the runtime can enforce",
        paragraphs: [
          "A token budget is only useful when it has a clear scope and a reliable signal. Decide whether the limit applies per agent, task, tenant, or time window, and identify how your deployment obtains usage and cost data. Provider pricing, retries, tools, and concurrent workers can all affect the final bill.",
          "A budget policy should specify both the accounting source and the action taken at the threshold. Provider usage records may arrive after generation, while local estimates can be incomplete or use a price table that has changed. State whether the limit is a hard stop, a warning, or an estimate, and make that distinction visible to operators.",
        ],
        points: [
          "Set a hard limit and a lower warning threshold.",
          "Aggregate concurrent work under the same task or tenant identity.",
          "Account for retries and in-flight work before deciding what to stop.",
          "Version pricing inputs and retain the usage events behind each decision.",
        ],
      },
      {
        heading: "Enforce policy close to the workload",
        paragraphs: [
          "A control plane can distribute policy, while a local runtime can apply the decision near the workload. FaultPlane Shield™ is described as a Rust and Linux eBPF/XDP protection layer for supported deployments, including traffic controls and configured spend limits. Confirm the exact policy inputs and enforcement behavior for your plan before relying on a limit as a billing guarantee.",
          "Kernel packet filters are suited to network-level signals such as source, destination, protocol, and rate. They do not inherently know the semantic token count or provider price inside an encrypted model request. A spend limit therefore needs a trusted usage signal from the application, provider, or control plane; network filtering can complement that accounting, not substitute for it.",
        ],
      },
      {
        heading: "Choose an explicit response",
        paragraphs: [
          "When a budget is reached, decide whether to pause the task, reject new work, shed load, or require operator approval. Preserve enough task and audit context to explain the action. Abruptly cutting a stream may protect spend but can leave application work incomplete.",
          "Make the response idempotent and observable. If several workers cross a threshold at once, they should not each launch a separate shutdown or retry loop. Emit the policy version, scope, observed usage, decision, and affected task identifier so teams can distinguish an enforcement event from an unrelated network failure.",
        ],
      },
      {
        heading: "Test thresholds and failure cases",
        paragraphs: [
          "Simulate a loop, burst traffic, and a delayed usage signal in a non-production environment. Check that the selected limit triggers at the right scope, that the event is visible in telemetry, and that a legitimate long-running run is not stopped by an overly broad threshold. Reconcile estimates against provider billing data before calling a budget exact.",
          "Test boundaries around the limit, including concurrent requests, delayed usage updates, retries, and a tenant with more than one active agent. Verify the operator override and recovery procedure as well as the rejection path. Keep policy examples separate from deployable configuration until the runtime's accepted schema and enforcement guarantees are documented for the release you run.",
        ],
      },
    ],
  },
];
