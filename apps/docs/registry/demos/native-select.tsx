import { NativeSelect } from "@ztheme/react";

export function NativeSelectDemo() {
  return (
    <NativeSelect defaultValue="" className="w-[200px]">
      <option value="" disabled>
        Select a fruit
      </option>
      <option value="apple">Apple</option>
      <option value="banana">Banana</option>
      <option value="grape">Grape</option>
    </NativeSelect>
  );
}

export const nativeSelectDemoCode = `import { NativeSelect } from "@ztheme/react";

export function Example() {
  return (
    <NativeSelect>
      <option value="apple">Apple</option>
      <option value="banana">Banana</option>
    </NativeSelect>
  );
}`;
