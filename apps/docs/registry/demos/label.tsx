import { Checkbox, Label } from "@zidniryi/ztheme";

export function LabelDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms-demo" />
      <Label htmlFor="terms-demo">Accept terms and conditions</Label>
    </div>
  );
}

export const labelDemoCode = `import { Checkbox, Label } from "@zidniryi/ztheme";

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  );
}`;
