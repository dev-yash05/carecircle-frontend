"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export function BlurText({
  text,
  className,
  delay = 45,
  as: Tag = "h1",
}: BlurTextProps) {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const words = text.split(" ");

  return (
    <Tag className={cn("inline-flex flex-wrap gap-x-[0.26em]", className)}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className={cn(
            "inline-block transition-all duration-500 ease-out-expo motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:blur-0",
            mounted
              ? "translate-y-0 opacity-100 blur-0"
              : "translate-y-2 opacity-0 blur-[6px]",
          )}
          style={{ transitionDelay: `${idx * delay}ms` }}
        >
          {word}
        </span>
      ))}
    </Tag>
  );
}
