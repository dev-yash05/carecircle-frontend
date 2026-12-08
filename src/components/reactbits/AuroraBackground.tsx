"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function AuroraBackground({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-background", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-aurora-drift absolute -left-[12%] -top-[28%] h-[520px] w-[520px] rounded-full bg-primary/15 blur-[110px] motion-reduce:animate-none dark:bg-primary/20" />
        <div
          className="animate-aurora-drift absolute -right-[10%] top-[8%] h-[440px] w-[440px] rounded-full bg-accent/12 blur-[110px] motion-reduce:animate-none dark:bg-accent/15"
          style={{ animationDelay: "-5s" }}
        />
        <div
          className="animate-aurora-drift absolute bottom-[-24%] left-[28%] h-[460px] w-[460px] rounded-full bg-sky-400/10 blur-[120px] motion-reduce:animate-none dark:bg-cyan-500/12"
          style={{ animationDelay: "-9s" }}
        />
        <div className="bg-dot-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
