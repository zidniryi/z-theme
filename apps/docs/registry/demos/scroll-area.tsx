import { ScrollArea, Separator } from "@zidniryi/ztheme";

const tags = Array.from({ length: 30 }, (_, i) => `component-${i + 1}`);

export function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-72 w-full max-w-xs rounded-xl border border-border">
      <div className="p-4">
        <h4 className="mb-3 text-sm font-medium leading-none">Components</h4>
        {tags.map((tag) => (
          <div key={tag}>
            <div className="py-2 text-sm">{tag}</div>
            <Separator />
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

export const scrollAreaDemoCode = `import { ScrollArea } from "@zidniryi/ztheme";

export function Example() {
  return (
    <ScrollArea className="h-72 w-48 rounded-xl border">
      <div className="p-4">Long scrollable content...</div>
    </ScrollArea>
  );
}`;
