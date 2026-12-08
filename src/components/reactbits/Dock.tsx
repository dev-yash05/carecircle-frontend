"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface DockItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  active?: boolean;
}

export function Dock({
  items,
  className,
}: {
  items: DockItem[];
  className?: string;
}) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);

  return (
    <nav
      aria-label="Primary mobile navigation"
      className={cn(
        "glass-chrome fixed inset-x-3 bottom-[calc(0.65rem+env(safe-area-inset-bottom,0px))] z-40 mx-auto max-w-md rounded-2xl border border-border/80 px-2 py-1.5 shadow-[0_12px_36px_-8px_rgba(15,23,42,0.22)] lg:hidden",
        className,
      )}
    >
      <div className="grid grid-cols-4 items-center gap-1">
        {items.map((item, idx) => {
          const isHovered = hoveredIdx === idx;
          const isNeighbor = hoveredIdx !== null && Math.abs(hoveredIdx - idx) === 1;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={cn(
                "pressable relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-medium transition-all duration-200 ease-out-expo motion-reduce:transform-none",
                item.active
                  ? "bg-primary/12 text-primary"
                  : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground",
                isHovered && "-translate-y-1 scale-105",
                isNeighbor && "-translate-y-0.5 scale-[1.02]",
              )}
            >
              <span className="flex h-5 w-5 items-center justify-center">{item.icon}</span>
              <span className="truncate leading-none">{item.label}</span>
              {item.active ? (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0.5 h-1 w-4 rounded-full bg-primary"
                />
              ) : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
