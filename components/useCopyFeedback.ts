"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function useCopyFeedback() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearStatus = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setCopied(false);
    setError("");
  }, []);

  const copyToClipboard = useCallback(
    async (text: string, failureMessage: string) => {
      clearStatus();
      if (!navigator.clipboard?.writeText) {
        setError("Clipboard unavailable. Select the text to copy it manually.");
        return false;
      }

      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        timeoutRef.current = setTimeout(() => {
          setCopied(false);
          timeoutRef.current = null;
        }, 2000);
        return true;
      } catch (error) {
        console.error("Could not copy text to the clipboard.", error);
        setError(failureMessage);
        return false;
      }
    },
    [clearStatus],
  );

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
    },
    [],
  );

  return { copied, error, copyToClipboard, clearStatus };
}
