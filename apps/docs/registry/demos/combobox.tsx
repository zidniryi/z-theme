"use client";

import * as React from "react";
import { Combobox } from "@zidniryi/ztheme";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "vite", label: "Vite" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

export function ComboboxDemo() {
  const [value, setValue] = React.useState("");
  return <Combobox options={frameworks} value={value} onValueChange={setValue} placeholder="Select framework..." />;
}

export const comboboxDemoCode = `import { Combobox } from "@zidniryi/ztheme";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "vite", label: "Vite" },
];

export function Example() {
  const [value, setValue] = React.useState("");
  return (
    <Combobox options={frameworks} value={value} onValueChange={setValue} placeholder="Select framework..." />
  );
}`;
