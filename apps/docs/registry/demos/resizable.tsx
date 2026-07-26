import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@zidniryi/ztheme";

export function ResizableDemo() {
  return (
    <ResizablePanelGroup
      direction="horizontal"
      className="h-48 w-full max-w-md rounded-xl border border-border"
    >
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center text-sm">One</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center text-sm">Two</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

export const resizableDemoCode = `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@zidniryi/ztheme";

export function Example() {
  return (
    <ResizablePanelGroup direction="horizontal">
      <ResizablePanel defaultSize={50}>One</ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>Two</ResizablePanel>
    </ResizablePanelGroup>
  );
}`;
