import { Label, RadioGroup, RadioGroupItem } from "@zidniryi/ztheme";

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="comfortable">
      {["default", "comfortable", "compact"].map((value) => (
        <div key={value} className="flex items-center gap-2">
          <RadioGroupItem value={value} id={`${value}-demo`} />
          <Label htmlFor={`${value}-demo`} className="capitalize">
            {value}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}

export const radioGroupDemoCode = `import { Label, RadioGroup, RadioGroupItem } from "@zidniryi/ztheme";

export function Example() {
  return (
    <RadioGroup defaultValue="comfortable">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="default" id="r1" />
        <Label htmlFor="r1">Default</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="comfortable" id="r2" />
        <Label htmlFor="r2">Comfortable</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="compact" id="r3" />
        <Label htmlFor="r3">Compact</Label>
      </div>
    </RadioGroup>
  );
}`;
