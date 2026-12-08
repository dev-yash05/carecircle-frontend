"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ShinyTextProps {
  text: string;
  className?: string;
  disabled?: boolean;
}

export function ShinyText({ text, className, disabled = false }: ShinyTextProps) {
  return (
    <span
      className={cn(
        "inline-block bg-clip-text",
        !disabled &&
          "animate-shiny-sweep bg-[length:220%_100%] text-foreground/75 [background-image:linear-gradient(120deg,currentColor_35%,hsl(var(--primary))_50%,currentColor_65%)] [-webkit-text-fill-color:transparent] motion-reduce:animate-none motion-reduce:[background-image:none] motion-reduce:[-webkit-text-fill-color:inherit]",
        className,
      )}
    >
      {text}
    </span>
  );
}
