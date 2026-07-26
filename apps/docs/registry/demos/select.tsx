import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@zidniryi/ztheme";

export function SelectDemo() {
  return (
    <Select defaultValue="violet">
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Select a color" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="violet">Violet</SelectItem>
        <SelectItem value="emerald">Emerald</SelectItem>
        <SelectItem value="amber">Amber</SelectItem>
        <SelectItem value="rose">Rose</SelectItem>
      </SelectContent>
    </Select>
  );
}

export const selectDemoCode = `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@zidniryi/ztheme";

export function Example() {
  return (
    <Select defaultValue="violet">
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Select a color" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="violet">Violet</SelectItem>
        <SelectItem value="emerald">Emerald</SelectItem>
        <SelectItem value="amber">Amber</SelectItem>
        <SelectItem value="rose">Rose</SelectItem>
      </SelectContent>
    </Select>
  );
}`;
