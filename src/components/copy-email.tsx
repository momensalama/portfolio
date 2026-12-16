"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const address = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      if (!address.current) return;
      setStatus("copied");
    } catch {
      if (!address.current) return;
      window.getSelection()?.selectAllChildren(address.current);
      window.clearTimeout(timer.current);
      setStatus("manual");
      return;
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 3500);
  }

  return (
    <div className="contact-actions">
      <a href={`mailto:${email}`} className="contact-email">
        <Mail size={18} aria-hidden />
        <span ref={address}>{email}</span>
      </a>
      <button type="button" className="copy-email" onClick={copy} aria-label="Copy email">
        {status === "copied" ? (
          <><Check size={16} aria-hidden /> Copied</>
        ) : (
          <><Copy size={16} aria-hidden /> Copy</>
        )}
      </button>
      <span role="status" className={status === "manual" ? "copy-help" : "sr-only"}>
        {status === "copied" && "Email copied to clipboard."}
        {status === "manual" && "Copy unavailable. Please copy the address manually."}
      </span>
    </div>
  );
}
