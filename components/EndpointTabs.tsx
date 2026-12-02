"use client";

import { useState } from "react";
import CopyCommand from "./CopyCommand";

const endpointExamples = {
  python: {
    label: "Python · health",
    language: "python",
    hint: "Check the daemon health endpoint with Python's standard library.",
    command:
      'from urllib.request import urlopen\n\nwith urlopen("http://localhost:8080/health") as response:\n    print(response.read().decode())',
  },
  typescript: {
    label: "TypeScript · metrics",
    language: "typescript",
    hint: "Fetch the daemon's registered metrics endpoint.",
    command:
      'const response = await fetch("http://localhost:8080/api/metrics");\nconst metrics = await response.json();\nconsole.log(metrics);',
  },
  go: {
    label: "Go · workers",
    language: "go",
    hint: "List workers from the daemon's registered workers endpoint.",
    command: `package main

import (
  "fmt"
  "io"
  "net/http"
)

func main() {
  response, err := http.Get("http://localhost:8080/api/workers")
  if err != nil {
    panic(err)
  }
  defer response.Body.Close()
  body, err := io.ReadAll(response.Body)
  if err != nil {
    panic(err)
  }
  fmt.Println(string(body))
}`,
  },
  curl: {
    label: "cURL · health",
    language: "shell",
    hint: "Check health and fetch runtime metrics.",
    command:
      "curl http://localhost:8080/health\ncurl http://localhost:8080/api/metrics",
  },
} as const;

type EndpointKey = keyof typeof endpointExamples;

export default function EndpointTabs() {
  const [activeTab, setActiveTab] = useState<EndpointKey>("python");
  const example = endpointExamples[activeTab];

  return (
    <div className="endpoint-examples">
      <div className="endpoint-tabs" aria-label="Choose a code example">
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
