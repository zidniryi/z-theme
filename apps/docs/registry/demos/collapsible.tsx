"use client";

import * as React from "react";
import { ChevronsUpDown } from "lucide-react";
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@zidniryi/ztheme";

export function CollapsibleDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-sm space-y-2">
      <div className="flex items-center justify-between gap-4 px-1">
        <span className="text-sm font-medium">@zidniryi starred 3 repositories</span>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ChevronsUpDown className="h-4 w-4" />
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-lg border border-border px-4 py-2 text-sm shadow-sm">@zidniryi/ztheme</div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-lg border border-border px-4 py-2 text-sm shadow-sm">@radix-ui/primitives</div>
        <div className="rounded-lg border border-border px-4 py-2 text-sm shadow-sm">@ztheme/docs</div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export const collapsibleDemoCode = `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@zidniryi/ztheme";

export function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>Hidden content revealed on toggle.</CollapsibleContent>
    </Collapsible>
  );
}`;
