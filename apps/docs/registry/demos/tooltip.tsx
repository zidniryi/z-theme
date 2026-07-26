import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@zidniryi/ztheme";

export function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover me</Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Add to library</p>
      </TooltipContent>
    </Tooltip>
  );
}

export const tooltipDemoCode = `import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@zidniryi/ztheme";

// Wrap your app once in <TooltipProvider> (already done in the docs layout).
export function Example() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover me</Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Add to library</p>
      </TooltipContent>
    </Tooltip>
  );
}`;
