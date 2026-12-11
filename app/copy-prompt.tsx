"use client";

import { useEffect, useRef, useState } from "react";

// A prompt in a code box with a clipboard button that copies it. The icon
// turns into a check mark for two seconds, and screen readers hear "Copied".
export function CopyPrompt({ text }: { text: string }) {
  const codeRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Clipboard access denied or unavailable: select the prompt so it can
      // be copied by hand.
      const code = codeRef.current;
      const selection = window.getSelection();
      if (!code || !selection) return;
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
    }
  };

  return (
    <>
      <pre className="vbg-custom-prompt">
        <code ref={codeRef}>{text}</code>
        <button
          type="button"
          className="vbg-custom-copy"
          aria-label={copied ? "Copied" : "Copy prompt"}
          onClick={copy}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {copied ? (
              <path d="M20 6 9 17l-5-5" />
            ) : (
              <>
                <rect x="8" y="2" width="8" height="4" rx="1" />
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              </>
            )}
          </svg>
        </button>
      </pre>
      <span className="vbg-visually-hidden" role="status">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}
