import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div className={cn("mx-auto max-w-5xl px-6 py-16 sm:py-24", className)}>
      {children}
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  accent?: string;
}

export function PageHeader({ title, subtitle, accent }: PageHeaderProps) {
  return (
    <div className="mb-12 sm:mb-16">
      {accent && (
        <p className="font-accent text-xs tracking-widest text-muted-foreground uppercase mb-3 animate-fade-in">
          {accent}
        </p>
      )}
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground animate-fade-in-delay-1">
        <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">{title}</span>
      </h1>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed animate-fade-in-delay-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}
