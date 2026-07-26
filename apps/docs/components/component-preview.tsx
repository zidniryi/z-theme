import * as React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@zidniryi/ztheme";
import { registry } from "../registry";
import { CodeBlock } from "./code-block";

export function ComponentPreview({ name }: { name: string }) {
  const entry = registry[name];

  if (!entry) {
    return (
      <div className="my-4 rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
        No preview registered for <code>{name}</code>.
      </div>
    );
  }

  const Demo = entry.demo;

  return (
    <Tabs defaultValue="preview" className="my-6">
      <TabsList>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">
        <div className="flex min-h-[220px] w-full items-center justify-center rounded-xl border border-border bg-[radial-gradient(circle_at_1px_1px,hsl(var(--muted-foreground)/0.15)_1px,transparent_0)] bg-[size:16px_16px] p-10">
          <Demo />
        </div>
      </TabsContent>
      <TabsContent value="code">
        <CodeBlock>
          <code>{entry.code}</code>
        </CodeBlock>
      </TabsContent>
    </Tabs>
  );
}
