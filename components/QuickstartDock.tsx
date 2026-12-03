"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import useCopyFeedback from "./useCopyFeedback";
import { Check, Copy } from "lucide-react";

const command = "go run ./cmd/daemon";

export default function QuickstartDock() {
  const { copied, error, copyToClipboard } = useCopyFeedback();
  const dockRef = useRef<HTMLElement>(null);
  const [isObscuringContent, setIsObscuringContent] = useState(false);

  useEffect(() => {
    let frame = 0;
    const textOrControlSelector =
      "a, button, h1, h2, h3, h4, p, span, strong, small, pre, code, table, li, input, textarea, select";

    function updateVisibility() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const dock = dockRef.current;
        if (!dock) return;

        const bounds = dock.getBoundingClientRect();
        const samplePoints = [0.25, 0.5, 0.75];
        const obscuresContent = samplePoints.some((xRatio) =>
          samplePoints.some((yRatio) =>
            document
              .elementsFromPoint(
                bounds.left + bounds.width * xRatio,
                bounds.top + bounds.height * yRatio,
              )
              .some(
                (element) =>
                  !dock.contains(element) &&
                  element.matches(textOrControlSelector),
              ),
          ),
        );

        setIsObscuringContent(obscuresContent);
      });
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  async function copyCommand() {
    await copyToClipboard(
      command,
      "Copy failed; select the command to copy it manually.",
    );
  }

  return (
    <aside
      ref={dockRef}
      className={`quickstart-dock fixed hidden md:flex bottom-5 left-1/2 -translate-x-1/2 z-40 rounded-full bg-zinc-950/90 backdrop-blur-md border border-zinc-800 px-4 py-2 shadow-2xl items-center gap-3${isObscuringContent ? " is-obscured" : ""}`}
      aria-label="Quickstart shortcuts"
      aria-hidden={isObscuringContent}
    >
      <button
        className={copied ? "is-copied" : ""}
        type="button"
        onClick={copyCommand}
        aria-label={copied ? "Command copied" : "Copy daemon command"}
      >
        {copied ? (
          <Check size={14} aria-hidden="true" />
        ) : (
          <Copy size={14} aria-hidden="true" />
        )}
        {copied ? <span>✓ Copied</span> : <code>$ {command}</code>}
      </button>
      <Link href="/quickstart">Quickstart</Link>
      <a
        href="https://faultplane.vercel.app/signup"
        target="_blank"
        rel="noopener noreferrer"
      >
        Start Free →
      </a>
      <span className="sr-only" aria-live="polite">
        {error || (copied ? "Command copied." : "")}
      </span>
    </aside>
  );
}
