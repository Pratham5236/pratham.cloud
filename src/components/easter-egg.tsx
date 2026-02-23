"use client";

import { useEffect, useState, useCallback, useRef } from "react";

interface EasterEggEntry {
  id: string;
  trigger: string;
  label: string;
  message: string;
  sublabel?: string;
}

const easterEggs: EasterEggEntry[] = [
  {
    id: "iam",
    trigger: "iam",
    label: "IAM",
    message: "Identity is the control plane of modern systems.",
    sublabel: "// access.granted",
  },
  {
    id: "sudo",
    trigger: "sudo",
    label: "SUDO",
    message: "With great privilege comes great audit trails.",
    sublabel: "// escalation.logged",
  },
  {
    id: "ping",
    trigger: "ping",
    label: "PING",
    message: "PONG — 0.42ms from pratham.cloud",
    sublabel: "// 64 bytes received",
  },
  {
    id: "auth",
    trigger: "auth",
    label: "AUTH",
    message: "Trust is not a boolean. It's a spectrum of assertions.",
    sublabel: "// token.verified",
  },
  {
    id: "zero",
    trigger: "zero",
    label: "ZERO TRUST",
    message: "Never trust. Always verify. Every request. Every time.",
    sublabel: "// policy.enforced",
  },
];

export function EasterEgg() {
  const [active, setActive] = useState<EasterEggEntry | null>(null);
  const [exiting, setExiting] = useState(false);
  const bufferRef = useRef("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const dismiss = useCallback(() => {
    setExiting(true);
    setTimeout(() => {
      setActive(null);
      setExiting(false);
    }, 300);
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;

      const key = e.key.toLowerCase();
      if (key.length !== 1 || !/[a-z]/.test(key)) return;

      bufferRef.current += key;

      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        bufferRef.current = "";
      }, 2000);

      for (const egg of easterEggs) {
        if (bufferRef.current.endsWith(egg.trigger)) {
          bufferRef.current = "";
          setActive(egg);
          setExiting(false);
          setTimeout(dismiss, 4000);
          break;
        }
      }
    },
    [dismiss]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timeoutRef.current);
    };
  }, [handleKeyDown]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-6 pointer-events-none">
      <div
        className={`${exiting ? "easter-egg-exit" : "easter-egg-animate"} bg-background/95 border border-primary/20 backdrop-blur-xl rounded-lg px-8 py-6 max-w-md text-center shadow-2xl shadow-primary/5`}
      >
        <p className="font-accent text-[10px] text-primary/60 mb-1 tracking-widest uppercase">
          {active.sublabel}
        </p>
        <p className="font-accent text-xs text-primary mb-3 tracking-widest uppercase">
          {active.label}
        </p>
        <p className="text-base text-foreground leading-relaxed">
          {active.message}
        </p>
      </div>
    </div>
  );
}

/** Visible hint component shown in the footer */
export function EasterEggHint() {
  const [revealed, setRevealed] = useState(0);

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={() => setRevealed((r) => Math.min(r + 1, easterEggs.length))}
        className="font-accent text-[10px] text-muted-foreground/40 hover:text-primary/60 transition-colors tracking-widest uppercase cursor-pointer"
      >
        {revealed === 0
          ? "// try typing something"
          : revealed < easterEggs.length
            ? `// ${revealed}/${easterEggs.length} discovered — click for hint`
            : "// all secrets found"}
      </button>
      {revealed > 0 && (
        <div className="flex flex-wrap justify-center gap-2">
          {easterEggs.slice(0, revealed).map((egg) => (
            <span
              key={egg.id}
              className="font-accent text-[10px] text-primary/40 tracking-wider"
            >
              [{egg.trigger}]
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
