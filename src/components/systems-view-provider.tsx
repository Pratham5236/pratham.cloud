"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

interface SystemsViewContextType {
  enabled: boolean;
  toggle: () => void;
}

const SystemsViewContext = createContext<SystemsViewContextType>({
  enabled: false,
  toggle: () => {},
});

export function useSystemsView() {
  return useContext(SystemsViewContext);
}

function SystemsStatusBar() {
  const [uptime, setUptime] = useState(0);
  const [latency, setLatency] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      setUptime((u) => u + 1);
      setLatency(Math.floor(8 + Math.random() * 15));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-primary/20 bg-background/95 backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-6 py-1.5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="sys-status-dot" />
            <span className="font-accent text-[10px] text-primary/70">
              SYSTEMS ONLINE
            </span>
          </div>
          <div className="h-3 w-px bg-border" />
          <span className="font-accent text-[10px] text-muted-foreground">
            UPTIME {formatUptime(uptime)}
          </span>
          <div className="h-3 w-px bg-border" />
          <span className="font-accent text-[10px] text-muted-foreground">
            LATENCY {latency}ms
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span className="font-accent text-[10px] text-muted-foreground">
            NODE pratham.cloud
          </span>
          <div className="h-3 w-px bg-border" />
          <span className="font-accent text-[10px] text-muted-foreground">
            PROTO HTTPS/2
          </span>
          <div className="h-3 w-px bg-border" />
          <span className="font-accent text-[10px] text-primary/70">
            ■ SYS_VIEW ACTIVE
          </span>
        </div>
      </div>
    </div>
  );
}

function SystemsDataFlow() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {/* Vertical flow lines */}
      <div className="absolute left-[20%] top-0 bottom-0 w-px opacity-[0.06]">
        <div
          className="h-full"
          style={{
            background:
              "repeating-linear-gradient(180deg, transparent 0px, var(--primary) 1px, transparent 3px, transparent 60px)",
            animation: "data-flow 6s linear infinite",
          }}
        />
      </div>
      <div className="absolute left-[80%] top-0 bottom-0 w-px opacity-[0.04]">
        <div
          className="h-full"
          style={{
            background:
              "repeating-linear-gradient(180deg, transparent 0px, var(--primary) 1px, transparent 3px, transparent 80px)",
            animation: "data-flow 8s linear infinite",
          }}
        />
      </div>

      {/* Horizontal flow */}
      <div className="absolute top-[30%] left-0 right-0 h-px data-flow-line opacity-60" />
      <div className="absolute top-[70%] left-0 right-0 h-px data-flow-line opacity-50" style={{ animationDelay: "-1.5s" }} />

      {/* Connection nodes at intersections */}
      <div className="absolute left-[20%] top-[30%] -translate-x-0.5 -translate-y-0.5">
        <div className="sys-node" />
      </div>
      <div className="absolute left-[80%] top-[30%] -translate-x-0.5 -translate-y-0.5">
        <div className="sys-node" style={{ animationDelay: "-0.5s" }} />
      </div>
      <div className="absolute left-[20%] top-[70%] -translate-x-0.5 -translate-y-0.5">
        <div className="sys-node" style={{ animationDelay: "-1s" }} />
      </div>
      <div className="absolute left-[80%] top-[70%] -translate-x-0.5 -translate-y-0.5">
        <div className="sys-node" style={{ animationDelay: "-1.5s" }} />
      </div>
    </div>
  );
}

export function SystemsViewProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);

  return (
    <SystemsViewContext.Provider
      value={{ enabled, toggle: () => setEnabled((p) => !p) }}
    >
      {enabled && (
        <>
          <div className="pointer-events-none fixed inset-0 z-0 systems-grid-overlay" />
          <SystemsDataFlow />
        </>
      )}
      <div className={enabled ? "relative z-10 pb-8" : "relative z-10"}>
        {children}
      </div>
      {enabled && <SystemsStatusBar />}
    </SystemsViewContext.Provider>
  );
}
