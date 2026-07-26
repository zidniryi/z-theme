import { Button, Label, Popover, PopoverContent, PopoverTrigger } from "@zidniryi/ztheme";
import { Input } from "@zidniryi/ztheme";

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="grid gap-3">
          <h4 className="font-medium leading-none">Dimensions</h4>
          <p className="text-sm text-muted-foreground">Set the dimensions for the layer.</p>
          <div className="grid grid-cols-3 items-center gap-2">
            <Label htmlFor="width-demo">Width</Label>
            <Input id="width-demo" defaultValue="100%" className="col-span-2 h-8" />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export const popoverDemoCode = `import { Button, Input, Label, Popover, PopoverContent, PopoverTrigger } from "@zidniryi/ztheme";

export function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="grid gap-3">
          <h4 className="font-medium">Dimensions</h4>
          <div className="grid grid-cols-3 items-center gap-2">
            <Label htmlFor="width">Width</Label>
            <Input id="width" defaultValue="100%" className="col-span-2 h-8" />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}`;
