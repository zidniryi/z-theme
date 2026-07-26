import { Kbd, KbdGroup } from "@zidniryi/ztheme";

export function KbdDemo() {
  return (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  );
}

export const kbdDemoCode = `import { Kbd, KbdGroup } from "@zidniryi/ztheme";

export function Example() {
  return (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  );
}`;
