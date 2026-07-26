import { Label, Switch } from "@zidniryi/ztheme";

export function SwitchDemo() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="airplane-demo" />
      <Label htmlFor="airplane-demo">Airplane mode</Label>
    </div>
  );
}

export const switchDemoCode = `import { Label, Switch } from "@zidniryi/ztheme";

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">Airplane mode</Label>
    </div>
  );
}`;
