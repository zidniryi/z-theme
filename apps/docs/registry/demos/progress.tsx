"use client";

import * as React from "react";
import { Progress } from "@zidniryi/ztheme";

export function ProgressDemo() {
  const [progress, setProgress] = React.useState(20);

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(68), 400);
    return () => clearTimeout(timer);
  }, []);

  return <Progress value={progress} className="w-[280px]" />;
}

export const progressDemoCode = `import { Progress } from "@zidniryi/ztheme";

export function Example() {
  return <Progress value={68} className="w-[280px]" />;
}`;
