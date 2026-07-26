"use client";

import * as React from "react";
import { Button, DirectionProvider, Tabs, TabsContent, TabsList, TabsTrigger } from "@zidniryi/ztheme";

export function DirectionDemo() {
  const [dir, setDir] = React.useState<"ltr" | "rtl">("ltr");

  return (
    <div className="w-full max-w-sm space-y-3">
      <Button variant="outline" size="sm" onClick={() => setDir((d) => (d === "ltr" ? "rtl" : "ltr"))}>
        Toggle direction ({dir.toUpperCase()})
      </Button>
      <DirectionProvider dir={dir}>
        <Tabs defaultValue="one" dir={dir}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="one">One</TabsTrigger>
            <TabsTrigger value="two">Two</TabsTrigger>
          </TabsList>
          <TabsContent value="one" className="text-sm text-muted-foreground">
            Arrow-key navigation follows this direction.
          </TabsContent>
          <TabsContent value="two" className="text-sm text-muted-foreground">
            Switch direction to see focus order flip.
          </TabsContent>
        </Tabs>
      </DirectionProvider>
    </div>
  );
}

export const directionDemoCode = `import { DirectionProvider } from "@zidniryi/ztheme";

export function Example() {
  return (
    <DirectionProvider dir="rtl">
      <YourApp />
    </DirectionProvider>
  );
}`;
