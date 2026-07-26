import { Label, Textarea } from "@zidniryi/ztheme";

export function TextareaDemo() {
  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="message-demo">Message</Label>
      <Textarea id="message-demo" placeholder="Type your message here." />
    </div>
  );
}

export const textareaDemoCode = `import { Label, Textarea } from "@zidniryi/ztheme";

export function Example() {
  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="message">Message</Label>
      <Textarea id="message" placeholder="Type your message here." />
    </div>
  );
}`;
