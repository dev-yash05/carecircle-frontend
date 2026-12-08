"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function AnimatedList({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const items = React.Children.toArray(children);

  return (
    <div className={cn("space-y-2.5", className)}>
      {items.map((child, idx) => (
        <div
          key={idx}
          className="stagger-item"
          style={{ animationDelay: `${Math.min(idx * 45, 220)}ms` }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
