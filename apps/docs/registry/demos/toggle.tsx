import { Bold } from "lucide-react";
import { Toggle } from "@zidniryi/ztheme";

export function ToggleDemo() {
  return (
    <Toggle aria-label="Toggle bold">
      <Bold className="h-4 w-4" />
    </Toggle>
  );
}

export const toggleDemoCode = `import { Bold } from "lucide-react";
import { Toggle } from "@zidniryi/ztheme";

export function Example() {
  return (
    <Toggle aria-label="Toggle bold">
      <Bold className="h-4 w-4" />
    </Toggle>
  );
}`;
