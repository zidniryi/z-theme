import { Checkbox, Label } from "@zidniryi/ztheme";

export function CheckboxDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="marketing-demo" defaultChecked />
      <Label htmlFor="marketing-demo">Send me marketing emails</Label>
    </div>
  );
}

export const checkboxDemoCode = `import { Checkbox, Label } from "@zidniryi/ztheme";

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="marketing" defaultChecked />
      <Label htmlFor="marketing">Send me marketing emails</Label>
    </div>
  );
}`;
