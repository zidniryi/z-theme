import { Input, Label } from "@zidniryi/ztheme";

export function InputDemo() {
  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="email-demo">Email</Label>
      <Input id="email-demo" type="email" placeholder="you@example.com" />
    </div>
  );
}

export const inputDemoCode = `import { Input, Label } from "@zidniryi/ztheme";

export function Example() {
  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  );
}`;
