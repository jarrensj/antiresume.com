"use client";

import { useEffect, useRef, useState } from "react";

// A prompt in a code box. Double-clicking selects the whole prompt and copies
// it to the clipboard, then shows "Copied" (also announced to screen readers).
export function CopyPrompt({ text }: { text: string }) {
  const codeRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    // A double-click would otherwise select a single word. Select the whole
    // prompt instead, so it can still be copied by hand if the clipboard API
    // is unavailable.
    const code = codeRef.current;
    const selection = window.getSelection();
    if (code && selection) {
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Clipboard access denied or unavailable; the prompt stays selected.
    }
  };

  return (
    <div className="vbg-custom-prompt-row">
      <pre
        className="vbg-custom-prompt"
        title="Double-click to copy"
        onDoubleClick={copy}
      >
        <code ref={codeRef}>{text}</code>
      </pre>
      <span className="vbg-custom-prompt-status" role="status">
        {copied ? "Copied" : ""}
      </span>
    </div>
  );
}
