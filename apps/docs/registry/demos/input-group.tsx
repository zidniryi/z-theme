import { Search } from "lucide-react";
import { Input, InputGroup, InputGroupAddon } from "@zidniryi/ztheme";

export function InputGroupDemo() {
  return (
    <InputGroup className="w-full max-w-sm">
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <Input placeholder="Search components..." />
    </InputGroup>
  );
}

export const inputGroupDemoCode = `import { Search } from "lucide-react";
import { Input, InputGroup, InputGroupAddon } from "@zidniryi/ztheme";

export function Example() {
  return (
    <InputGroup>
      <InputGroupAddon><Search /></InputGroupAddon>
      <Input placeholder="Search components..." />
    </InputGroup>
  );
}`;
