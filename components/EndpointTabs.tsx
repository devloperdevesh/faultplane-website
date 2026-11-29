"use client";

import { useState } from "react";
import CopyCommand from "./CopyCommand";

const endpointExamples = {
  python: {
    label: "Python (OpenAI / LangChain)",
    language: "shell",
    hint: "Export this variable before starting your Python agent.",
    command: 'export OPENAI_BASE_URL="http://localhost:9090/v1"',
  },
  typescript: {
    label: "TypeScript / Next.js",
    language: ".env.local",
    hint: "Add this environment variable to your Next.js project.",
    command: 'OPENAI_BASE_URL="http://localhost:9090/v1"',
  },
  docker: {
    label: "Docker / Linux",
    language: "shell",
    hint: "Pass the endpoint into the container environment when starting Compose.",
    command: 'OPENAI_BASE_URL="http://localhost:9090/v1" docker compose up',
  },
} as const;

type EndpointKey = keyof typeof endpointExamples;

export default function EndpointTabs() {
  const [activeTab, setActiveTab] = useState<EndpointKey>("python");
  const example = endpointExamples[activeTab];

  return (
    <div className="endpoint-examples">
      <div className="endpoint-tabs" aria-label="Choose an agent stack">
        {(Object.keys(endpointExamples) as EndpointKey[]).map((key) => (
          <button
            type="button"
            key={key}
            className={activeTab === key ? "is-active" : ""}
            aria-pressed={activeTab === key}
            onClick={() => setActiveTab(key)}
          >
            {endpointExamples[key].label}
          </button>
        ))}
      </div>
      <p className="endpoint-hint">{example.hint}</p>
      <CopyCommand command={example.command} language={example.language} />
    </div>
  );
}
