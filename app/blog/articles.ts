export type ComparisonRow = {
  label: string;
  faultplane: string;
  alternative: string;
  faultplaneCheck?: boolean;
};

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  points?: string[];
};

export type ComparisonArticle = {
  slug: string;
  category: string;
  competitor: string;
  title: string;
  summary: string;
  readingTime: string;
  tldr: string[];
  chooseFaultPlane: string[];
  chooseAlternative: string[];
  comparisonRows: ComparisonRow[];
  sectionTables: {
    openSource: ComparisonRow[];
    liveStream: ComparisonRow[];
    runtimeControls: ComparisonRow[];
    pricing: ComparisonRow[];
  };
  architecture: ArticleSection[];
  selfHosting: string[];
  pricing: string[];
};

export const comparisonArticles: ComparisonArticle[] = [
  {
    slug: "faultplane-vs-litellm",
    category: "Comparisons",
    competitor: "LiteLLM",
    title:
      "FaultPlane vs. LiteLLM: OS-Boundary Stream Continuity vs. Multi-Provider HTTP Routing",
    summary:
      "These tools address different failure boundaries: provider routing at the HTTP layer versus session continuity around a live workload.",
    readingTime: "15 min read",
    tldr: [
      "LiteLLM focuses on a unified interface to model providers, routing, and gateway operations; FaultPlane focuses on Linux worker and stream continuity.",
      "A request retry can route new work, but it does not by itself reconstruct an in-flight agent session, acknowledged SSE output, or completed tool side effects.",
      "For a compatible OpenAI-style endpoint, FaultPlane can sit behind a base_url change; test stream and auth behavior with your provider before rollout.",
      "FaultPlane's Apache-2.0 Go runtime is separate from commercial Shield™ protections; neither product should be treated as a substitute for application-level idempotency.",
    ],
    chooseFaultPlane: [
      "You need a runtime-level view of worker and socket health alongside tracked stream progress.",
      "You want to test standby recovery for a supported live-stream path, rather than only route a new HTTP request.",
      "A configured endpoint can be adopted through your existing base_url, without changing your agent framework's SDK.",
      "Linux eBPF/XDP protection is relevant to your deployment and you can run Shield on a supported host.",
    ],
    chooseAlternative: [
      "Your primary need is multi-provider model routing, virtual keys, load balancing, fallbacks, or a centralized LLM gateway.",
      "You want provider integrations and gateway policy as the primary layer for your workload.",
      "Your workload is stateless or safe to restart at a request boundary, and your retry policy already handles duplicates.",
      "You prefer one product to own provider routing and gateway policy; verify current deployment and feature fit with LiteLLM.",
    ],
    comparisonRows: [
      {
        label: "License",
        faultplane: "Apache-2.0 Go runtime; Shield™ is commercial",
        alternative: "Review LiteLLM's current core and hosted-service terms",
      },
      {
        label: "Integration effort",
        faultplane: "Configure a compatible base_url",
        alternative: "Use its gateway and provider configuration",
      },
      {
        label: "Live stream recovery",
        faultplane: "Tracks runtime stream progress; validate replay semantics",
        alternative: "Request routing is not a workflow checkpoint",
        faultplaneCheck: true,
      },
      {
        label: "Standby GPU failover",
        faultplane:
          "Configured path; published 9.4 ms figure needs workload validation",
        alternative: "Requires an application or infrastructure recovery policy",
      },
      {
        label: "Kernel eBPF/XDP guard",
        faultplane: "Shield™ on supported Linux deployments",
        alternative: "Not the gateway's primary responsibility",
      },
      {
        label: "Starting price",
        faultplane:
          "Core runtime: Apache-2.0; Shield™ Pro from $299/mo + $29/node",
        alternative: "Check current self-hosted and hosted pricing",
      },
    ],
    sectionTables: {
      openSource: [
        {
          label: "Core license",
          alternative: "Review current LiteLLM core and hosted-service terms",
          faultplane: "Public Go runtime: Apache-2.0",
        },
        {
          label: "Self-hosting",
          alternative: "Self-hosted deployment option; operate its gateway stack",
          faultplane: "Run the Go runtime in your environment",
        },
        {
          label: "Commercial boundary",
          alternative: "Confirm included features for the selected offering",
          faultplane: "Shield™ and hosted Control Plane are separate terms",
        },
      ],
      liveStream: [
        {
          label: "Primary boundary",
          alternative: "Model-provider and HTTP gateway routing",
          faultplane: "Linux worker, socket, and bounded stream state",
        },
        {
          label: "Mid-stream failure",
          alternative: "Retry or fallback can start another request",
          faultplane: "Track runtime progress; validate resume semantics",
        },
        {
          label: "Integration",
          alternative: "Use gateway endpoint and provider configuration",
          faultplane: "Configure a compatible client base_url",
        },
      ],
      runtimeControls: [
        {
          label: "Network protection",
          alternative: "Gateway-level policies; host protection is separate",
          faultplane: "Shield™ eBPF/XDP on supported Linux hosts",
        },
        {
          label: "Spend policy",
          alternative: "Check usage and enforcement features for your plan",
          faultplane: "Configured controls require a trusted usage signal",
        },
        {
          label: "Recovery timing",
          alternative: "Depends on route, provider, and retry policy",
          faultplane: "Published 9.4 ms figure is not a universal SLA",
        },
      ],
      pricing: [
        {
          label: "Self-hosted core",
          alternative: "Check current license and support terms",
          faultplane: "Go runtime is Apache-2.0",
        },
        {
          label: "Commercial entry point",
          alternative: "Check current hosted and enterprise pricing",
          faultplane: "Shield™ Pro from $299/mo + $29/node",
        },
      ],
    },
    architecture: [
      {
        heading: "Routing a request is not restoring a session",
        paragraphs: [
          "A model gateway and a continuity runtime can both sit on an inference path, but they make different promises. A gateway chooses a provider or route for an HTTP request. When a stream breaks after the client has received some events, retrying that request can create a second generation; it cannot infer which tokens the client committed, whether a tool ran, or what state the agent had in memory.",
          "FaultPlane is designed around the worker and transport boundary: observe connection and worker health, track stream progress in its Go runtime, and evaluate a configured standby path. That is a narrower problem than general provider routing. Keep the two responsibilities explicit instead of assuming that a routing fallback is equivalent to session restoration.",
        ],
      },
      {
        heading: "What a base_url change does—and does not—solve",
        paragraphs: [
          "For an OpenAI-compatible client, pointing its base_url at a compatible FaultPlane endpoint can avoid replacing the agent SDK. That reduces integration churn, but it is not a universal drop-in guarantee: the endpoint must expose the expected API path, authentication must be configured for the deployment, and streaming behavior must match the client's expectations.",
          "The application still owns semantic decisions. TCP delivery is not proof that a client persisted an event, and a restored stream offset does not make an external tool call exactly-once. Use idempotency keys or deduplication for side effects, and test the cut points that matter: mid-event, during a tool call, and after the tool succeeds but before its result is recorded.",
        ],
        points: [
          "Keep provider routing and agent-session recovery as separate layers.",
          "Measure client-acknowledged progress, not only bytes written to a socket.",
          "Exercise failures against the actual provider, SDK, and streaming protocol.",
        ],
      },
      {
        heading: "The operating-system boundary changes the failure model",
        paragraphs: [
          "A gateway generally sees requests and responses. A Linux runtime can additionally observe socket state and worker health below a framework-specific SDK. That placement can make it possible to reason about a broken upstream path without rewriting an agent around a new workflow abstraction, while still leaving application-level meaning with the application.",
          "FaultPlane describes a lock-free Go ring-buffer model for bounded stream state and a commercial Rust/eBPF/XDP Shield™ layer for supported Linux deployments. A bounded buffer is not durable workflow storage, and kernel packet filtering cannot decode encrypted provider usage to independently guarantee a token budget. Configure and validate each layer according to its actual boundary.",
        ],
      },
      {
        heading: "Testing a mid-stream GPU failure",
        paragraphs: [
          "A useful comparison is a controlled failure test, not a feature checklist. Send a stream through the exact gateway and provider configuration you plan to use, then terminate or isolate the serving worker at known points. Record the last event the client persisted, whether a tool call ran, when a standby became eligible, and when the client received the next valid event.",
          "A retry policy may successfully select another provider for a fresh request while still leaving the prior agent turn ambiguous. A runtime recovery path may preserve transport progress while still requiring the application to rebuild model or tool context. Measure each outcome separately, including duplicated side effects and any stream discontinuity.",
          "The public FaultPlane interface shows a 9.4 ms standby handoff figure. Treat it as a product-specific reported measurement, not a promise for every provider, cluster, or recovery point. Reproduce the benchmark in your environment before using it as an SLO.",
        ],
      },
    ],
    selfHosting: [
      "The public Go session runtime is Apache-2.0 and can be built and run locally. Its daemon exposes management and telemetry routes; OpenAI-compatible generation traffic must be routed through an endpoint configured to provide the required API path. Do not assume the daemon's default health port is itself a model gateway.",
      "LiteLLM also offers self-hosting and hosted deployment options; compare the current packaging, licenses, and operational requirements directly. If both tools fit, they can be evaluated as complementary layers: provider routing at the gateway and workload recovery at the runtime boundary.",
    ],
    pricing: [
      "FaultPlane's public site lists Shield™ Pro from $299 per month plus $29 per node; the Apache-2.0 Go runtime is separate. Confirm the current plan scope, supported kernel configurations, and commercial terms before budgeting a deployment.",
      "LiteLLM pricing and included capabilities can vary between self-hosted and hosted offerings. Compare the current price for your request volume, provider mix, support needs, and control-plane requirements rather than treating gateway and runtime prices as directly interchangeable.",
    ],
  },
  {
    slug: "faultplane-vs-temporal",
    category: "Comparisons",
    competitor: "Temporal",
    title:
      "FaultPlane vs. Temporal: Zero-SDK Transport Recovery vs. Durable Workflow Orchestration",
    summary:
      "A transport runtime and a durable workflow engine protect different units of work. Choose based on whether you need socket continuity, business-process durability, or both.",
    readingTime: "15 min read",
    tldr: [
      "Temporal models durable application workflows; FaultPlane focuses on Linux worker health and live-stream progress.",
      "A socket checkpoint cannot replace durable workflow history, timers, activity retries, or business-level compensation.",
      "FaultPlane aims for a compatible base_url integration on supported routes; Temporal generally asks the application to express work through its workflow model and SDK.",
      "These systems can be complementary: use workflow orchestration for durable business state and a transport runtime for a separately validated stream-recovery boundary.",
    ],
    chooseFaultPlane: [
      "You need to observe a supported worker/socket failure without migrating every agent step into a workflow SDK.",
      "The key recovery objective is continuity around a live connection and bounded stream state.",
      "You want a one-line base_url integration where the protocol and gateway configuration are compatible.",
      "You operate supported Linux infrastructure and want the optional Shield™ eBPF/XDP protection layer.",
    ],
    chooseAlternative: [
      "You need durable multi-day workflows, timers, retries, activity state, or compensation across services.",
      "Your system needs application-level workflow history and orchestration semantics as a core capability.",
      "You can make the application model its steps and side effects under a workflow engine's programming model.",
      "You need a broader durable-execution layer rather than a transport-focused session runtime.",
    ],
    comparisonRows: [
      {
        label: "License",
        faultplane: "Apache-2.0 Go runtime; Shield™ is commercial",
        alternative: "Temporal Server is available as open source; Cloud terms vary",
      },
      {
        label: "Integration effort",
        faultplane: "Configure a compatible base_url",
        alternative: "Model workflows and activities using the SDK",
      },
      {
        label: "Live stream recovery",
        faultplane: "Tracks runtime stream progress; validate replay semantics",
        alternative: "Requires workflow/application modeling for stream state",
        faultplaneCheck: true,
      },
      {
        label: "Standby GPU failover",
        faultplane:
          "Configured path; published 9.4 ms figure needs workload validation",
        alternative: "Orchestrate workers and activities in your workflow design",
      },
      {
        label: "Kernel eBPF/XDP guard",
        faultplane: "Shield™ on supported Linux deployments",
        alternative: "Not a workflow engine's primary responsibility",
      },
      {
        label: "Starting price",
        faultplane:
          "Core runtime: Apache-2.0; Shield™ Pro from $299/mo + $29/node",
        alternative: "Self-hosted or Cloud pricing; check current terms",
      },
    ],
    sectionTables: {
      openSource: [
        {
          label: "Core license",
          alternative: "Temporal Server available as open source; Cloud terms vary",
          faultplane: "Public Go runtime: Apache-2.0",
        },
        {
          label: "Self-hosting",
          alternative: "Self-host server and persistence infrastructure",
          faultplane: "Run the Go runtime in your environment",
        },
        {
          label: "Commercial boundary",
          alternative: "Temporal Cloud pricing and support are separate",
          faultplane: "Shield™ and hosted Control Plane are separate terms",
        },
      ],
      liveStream: [
        {
          label: "Primary boundary",
          alternative: "Durable application workflow and activity history",
          faultplane: "Linux worker, socket, and bounded stream state",
        },
        {
          label: "Mid-stream failure",
          alternative: "Model progress and retries in workflow/application state",
          faultplane: "Track runtime progress; validate resume semantics",
        },
        {
          label: "Integration",
          alternative: "Express work through workflow and activity APIs",
          faultplane: "Configure a compatible client base_url",
        },
      ],
      runtimeControls: [
        {
          label: "Network protection",
          alternative: "Workflow orchestration does not replace host filtering",
          faultplane: "Shield™ eBPF/XDP on supported Linux hosts",
        },
        {
          label: "Spend policy",
          alternative: "Implement application-specific usage policy",
          faultplane: "Configured controls require a trusted usage signal",
        },
        {
          label: "Recovery timing",
          alternative: "Depends on workflow scheduling and activity behavior",
          faultplane: "Published 9.4 ms figure is not a universal SLA",
        },
      ],
      pricing: [
        {
          label: "Self-hosted core",
          alternative: "Server is open source; infrastructure and operations apply",
          faultplane: "Go runtime is Apache-2.0",
        },
        {
          label: "Commercial entry point",
          alternative: "Cloud pricing depends on current usage and plan",
          faultplane: "Shield™ Pro from $299/mo + $29/node",
        },
      ],
    },
    architecture: [
      {
        heading: "Compare the recovery unit before the product",
        paragraphs: [
          "Temporal and FaultPlane are not interchangeable implementations of one abstraction. Temporal persists workflow history so application code can coordinate durable steps, timers, retries, and activities. FaultPlane is a Go runtime focused on transport and worker signals around an in-flight agent session. The first question is whether your failure objective is a business process, a model request, a live socket, or all three.",
          "When a GPU worker disappears, starting a replacement does not prove that the agent's last tool call committed. A workflow engine can represent that application-level state when the workflow is designed to do so. A socket-level checkpoint can help track transport progress, but cannot independently decide whether an external tool call should be repeated.",
        ],
      },
      {
        heading: "SDK-free integration is a trade-off, not magic",
        paragraphs: [
          "For compatible traffic, FaultPlane can be introduced by configuring a base_url rather than rewriting the agent around a new workflow SDK. This can be useful when the goal is to preserve an existing application shape and test transport-level recovery. It also means the application remains responsible for task state and safe replay.",
          "Temporal's workflow model asks developers to represent execution in durable workflow and activity boundaries. That integration effort buys a different capability: history-driven execution and orchestration semantics. A migration is justified when those semantics are needed, not simply because a model response streams over HTTP.",
        ],
        points: [
          "Use workflow history for durable business decisions and long-lived timers.",
          "Use transport-aware recovery for a separately defined socket boundary.",
          "Keep external side effects idempotent and reconcile ambiguous outcomes.",
        ],
      },
      {
        heading: "Design a layered failure boundary",
        paragraphs: [
          "A layered design can use Temporal to persist an agent job's durable milestones and FaultPlane to evaluate an eligible standby when a supported live stream or worker path fails. The layers need a clear contract: which system owns the task identifier, which checkpoint is authoritative, and what happens if a transport resumes from a point the workflow has not committed.",
          "FaultPlane's ring buffer is bounded runtime state, not a distributed workflow database. Temporal workflow history is not a transparent mechanism for restoring arbitrary kernel socket state. Use each tool for the state it actually records, and add reconciliation when an event may have reached one layer but not another.",
        ],
      },
      {
        heading: "State ownership determines correctness",
        paragraphs: [
          "Write down the authoritative state for a run before combining tools. A workflow history can record that an activity completed, while the client may have received only part of the corresponding stream. Conversely, a transport checkpoint may indicate acknowledged stream progress while the workflow has not yet committed the business step. A boundary contract should define how those cases reconcile.",
          "For a tool with external side effects, persist an idempotency key and operation result at the application or activity layer. After a worker crash, inspect that durable result before replaying the call. Neither a socket offset nor an HTTP retry policy can infer whether a remote side effect committed if the response was lost.",
          "Choose the smallest layer that owns the guarantee. Use a workflow engine for durable orchestration and a transport runtime for the socket and stream concerns it can observe; keep deployment health, model-provider retries, and business compensation explicit.",
        ],
      },
    ],
    selfHosting: [
      "FaultPlane's Go session runtime is Apache-2.0; commercial Shield™ features and hosted Control Plane capabilities are separately licensed. The runtime can be built locally with Go, while eBPF/XDP features require a compatible Linux host and the required capabilities.",
      "Temporal can be self-hosted or used through its Cloud offering. Self-hosting moves persistence, upgrades, capacity, and operational responsibility to your team. Compare the full operational footprint: a transport runtime is not a replacement for a workflow service, and a workflow service does not automatically provide host-level socket protection.",
    ],
    pricing: [
      "The public FaultPlane site lists Shield™ Pro from $299 per month plus $29 per node, with the Go runtime licensed under Apache-2.0. Confirm the selected plan's exact Shield, Control Plane, and support scope before comparing totals.",
      "Temporal's self-hosted and Cloud costs have different infrastructure and usage components. Model workflow volume, persistence, support, and operations against your own architecture; do not compare a hosted workflow service directly with a self-hosted runtime binary.",
    ],
  },
  {
    slug: "faultplane-vs-portkey",
    category: "Comparisons",
    competitor: "Portkey",
    title:
      "FaultPlane vs. Portkey: Self-Hosted Socket Ring Buffers vs. Managed AI Gateways",
    summary:
      "Compare a workload-adjacent recovery runtime with an AI gateway focused on provider access, request policy, and observability.",
    readingTime: "15 min read",
    tldr: [
      "Portkey is an AI gateway product; FaultPlane centers on Linux worker and socket continuity for supported deployments.",
      "Gateway retries and provider failover help with new requests, but do not by themselves recover acknowledged state in an interrupted agent stream.",
      "FaultPlane's Go runtime can be self-hosted; the separate commercial Shield™ layer adds supported Linux eBPF/XDP protection.",
      "Choose based on your trust boundary and failure objective; confirm gateway deployment options and current product terms directly with Portkey.",
    ],
    chooseFaultPlane: [
      "You need a runtime near your workloads to track worker and connection health across a failure.",
      "You want to evaluate bounded stream-offset tracking and a configured standby recovery path.",
      "Your existing client can use a compatible base_url, avoiding a framework SDK migration.",
      "You need Linux eBPF/XDP packet protection for a supported fleet and can operate within its host requirements.",
    ],
    chooseAlternative: [
      "You primarily need an AI gateway for provider routing, virtual keys, request policy, and centralized observability.",
      "You want a managed gateway's provider ecosystem rather than a host-adjacent runtime.",
      "Your continuity requirements are satisfied by routing and retrying new requests.",
      "You prefer to keep kernel-level protection outside the application gateway's responsibilities.",
    ],
    comparisonRows: [
      {
        label: "License",
        faultplane: "Apache-2.0 Go runtime; Shield™ is commercial",
        alternative: "Review current Portkey open-source and hosted terms",
      },
      {
        label: "Integration effort",
        faultplane: "Configure a compatible base_url",
        alternative: "Integrate with the gateway's routing and policy model",
      },
      {
        label: "Live stream recovery",
        faultplane: "Tracks runtime stream progress; validate replay semantics",
        alternative: "Gateway retry policy is not a session checkpoint",
        faultplaneCheck: true,
      },
      {
        label: "Standby GPU failover",
        faultplane:
          "Configured path; published 9.4 ms figure needs workload validation",
        alternative: "Depends on gateway routes and workload orchestration",
      },
      {
        label: "Kernel eBPF/XDP guard",
        faultplane: "Shield™ on supported Linux deployments",
        alternative: "Not a cloud gateway's primary responsibility",
      },
      {
        label: "Starting price",
        faultplane:
          "Core runtime: Apache-2.0; Shield™ Pro from $299/mo + $29/node",
        alternative: "Check current self-hosted and hosted pricing",
      },
    ],
    sectionTables: {
      openSource: [
        {
          label: "Core license",
          alternative: "Check current open-source component and hosted-service terms",
          faultplane: "Public Go runtime: Apache-2.0",
        },
        {
          label: "Self-hosting",
          alternative: "Deployment options and commitments vary by offering",
          faultplane: "Run the Go runtime in your environment",
        },
        {
          label: "VPC boundary",
          alternative: "Verify BYOVPC/private deployment scope for your plan",
          faultplane: "Review runtime, telemetry, and hosted control-plane paths",
        },
      ],
      liveStream: [
        {
          label: "Primary boundary",
          alternative: "AI gateway and provider-routing layer",
          faultplane: "Linux worker, socket, and bounded stream state",
        },
        {
          label: "Mid-stream failure",
          alternative: "Retry or fallback can start another request",
          faultplane: "Track runtime progress; validate resume semantics",
        },
        {
          label: "Integration",
          alternative: "Use gateway endpoint and provider configuration",
          faultplane: "Configure a compatible client base_url",
        },
      ],
      runtimeControls: [
        {
          label: "XDP flood protection",
          alternative: "Gateway controls operate at the gateway boundary",
          faultplane: "Shield™ XDP protection on supported Linux hosts",
        },
        {
          label: "Runaway spend ($/hr)",
          alternative: "Confirm token and usage guard behavior for the plan",
          faultplane:
            "Configured spend limits need a trusted usage signal and scope",
        },
        {
          label: "Cost unit",
          alternative: "Usage and pricing are plan-specific",
          faultplane: "Configure the documented policy scope; no universal $/hr guarantee",
        },
      ],
      pricing: [
        {
          label: "Self-hosted core",
          alternative: "Check current license and hosting terms",
          faultplane: "Go runtime is Apache-2.0",
        },
        {
          label: "Commercial entry point",
          alternative: "Managed and enterprise pricing are plan-specific",
          faultplane: "Shield™ Pro from $299/mo + $29/node",
        },
      ],
    },
    architecture: [
      {
        heading: "Cloud gateway and VPC runtime are different placements",
        paragraphs: [
          "An AI gateway can centralize model-provider routing, keys, request policy, and observability. A workload-adjacent runtime can observe Linux worker and socket signals closer to the process that owns a live session. Those placements affect both the features each component can provide and the data path your security team must review.",
          "FaultPlane's public Go runtime is designed to run in the customer's environment. That does not automatically guarantee that every request or piece of state remains within a particular VPC: network routes, logs, telemetry export, and any hosted Control Plane integration still need to be reviewed against the deployment. Validate the actual data boundary instead of relying on product labels.",
        ],
      },
      {
        heading: "A retrying gateway cannot infer every stream checkpoint",
        paragraphs: [
          "Provider fallback is valuable when a new request can be sent elsewhere. During an already-started response, however, the client may have consumed part of an SSE stream, the model may have emitted a partial tool call, or the agent may have triggered a side effect. A retry can create a second attempt, not necessarily a correct continuation.",
          "FaultPlane describes bounded stream-state tracking in a Go ring buffer and a recovery path that must be validated against a configured standby. The buffer does not make arbitrary provider streams resumable; provider protocol, client acknowledgements, and application semantics set the real boundary. Keep an explicit recovery refusal path when the checkpoint is ambiguous.",
        ],
        points: [
          "Record generated, sent, and client-acknowledged progress separately.",
          "Test provider changes and tool side effects before enabling retries.",
          "Use application-level deduplication where a call may be replayed.",
        ],
      },
      {
        heading: "eBPF/XDP is a host-boundary control",
        paragraphs: [
          "FaultPlane Shield™ is described as a commercial Rust and Linux eBPF/XDP protection layer for supported deployments. XDP can apply packet-level controls at a Linux network boundary; it is not a replacement for gateway-level authentication, model-provider routing, or usage accounting. These controls can complement one another when responsibilities are clear.",
          "Kernel features impose host, kernel, and privilege requirements that a hosted gateway may not expose to a customer. Conversely, running a gateway inside a VPC does not inherently provide eBPF/XDP protection on GPU hosts. Select deployment placement based on the exact threat model, required control plane, and operators responsible for each layer.",
        ],
      },
      {
        heading: "Privacy and policy need deployment-level evidence",
        paragraphs: [
          "A self-hosted runtime can keep its data path inside infrastructure you operate, but the phrase does not establish that every related service is in the same VPC. Inspect endpoint placement, credentials, telemetry export, logging, and hosted control-plane calls. For a BYOVPC or private deployment claim, obtain the exact scope and contractual commitments for the alternative plan under review.",
          "Likewise, a packet filter can enforce network-layer rules but cannot derive semantic token cost from encrypted provider traffic on its own. A $/hr token cap needs an authoritative usage source, an agreed accounting window, and a defined action when the threshold is reached. Validate how that signal is collected and what happens to in-flight streams before relying on it.",
          "For XDP flood controls, confirm kernel compatibility, privileges, policy scope, and failure behavior on the target hosts. Exercise the rule in a staging environment and verify both that unwanted traffic is dropped and that legitimate model traffic is not disrupted.",
        ],
      },
    ],
    selfHosting: [
      "The FaultPlane Go runtime is Apache-2.0 and is built to run in your infrastructure. Shield™ and hosted Control Plane features are commercial and have separate terms. The Shield path requires a compatible Linux deployment; confirm privileges and kernel requirements against your target hosts.",
      "Portkey offers gateway options whose deployment and data handling depend on the selected product and plan. Review the current architecture and data-processing terms directly. For a VPC-sensitive workload, draw the request, credential, telemetry, and failover paths before choosing between managed and self-hosted components.",
    ],
    pricing: [
      "FaultPlane Shield™ Pro is listed publicly from $299 per month plus $29 per node; the Go runtime is Apache-2.0. Plan scope and support can differ, so use a current commercial quote for production budgeting.",
      "Portkey's current pricing and feature availability depend on its offering and usage. Compare request volume, provider coverage, observability, support, self-hosting, and required host protections—not just the base monthly subscription.",
    ],
  },
];

export const editorialPosts = [
  ...comparisonArticles.map((article) => ({
    slug: article.slug,
    href: `/blog/${article.slug}`,
    category: "Comparisons",
    readingTime: article.readingTime,
    title: article.title,
    summary: article.summary,
    label: article.competitor,
  })),
  {
    slug: "stateless-gateways-live-llm-streams",
    href: "/guides/stateless-gateways-live-llm-streams",
    category: "Architecture",
    readingTime: "8 min read",
    title: "Why Stateless API Gateways Drop Live LLM Streams",
    summary:
      "A technical guide to the gap between retrying an HTTP request and recovering a stateful agent session.",
    label: "Transport & recovery",
  },
  {
    slug: "spot-gpu-preemptions-ai-agents",
    href: "/guides/spot-gpu-preemptions-ai-agents",
    category: "Guides",
    readingTime: "6 min read",
    title: "How to Stop Spot GPU Preemptions From Killing 40-Minute AI Agent Runs",
    summary:
      "A practical checklist for keeping long-running agent work recoverable when a worker disappears.",
    label: "Reliability",
  },
];
