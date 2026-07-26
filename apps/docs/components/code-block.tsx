"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@zidniryi/ztheme";

function getText(node: React.ReactNode): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(getText).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return getText(node.props.children);
  }
  return "";
}

export function CodeBlock(props: React.ComponentProps<"pre">) {
  const [copied, setCopied] = React.useState(false);
  const text = getText(props.children).replace(/\n$/, "");

  return (
    <div className="group relative my-4 overflow-hidden rounded-xl border border-border bg-[hsl(240_16%_9%)] shadow-sm">
      <button
        type="button"
        onClick={() => {
          navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
        className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white/60 opacity-0 transition-opacity hover:text-white group-hover:opacity-100"
        aria-label="Copy code"
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
      <pre className={cn("overflow-x-auto p-4 text-sm leading-relaxed text-zinc-100 ztheme-scrollbar")}>
        {props.children}
      </pre>
    </div>
  );
}
