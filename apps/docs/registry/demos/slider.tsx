import { Slider } from "@ztheme/react";

export function SliderDemo() {
  return <Slider defaultValue={[45]} max={100} step={1} className="w-[240px]" />;
}

export const sliderDemoCode = `import { Slider } from "@ztheme/react";

export function Example() {
  return <Slider defaultValue={[45]} max={100} step={1} className="w-[240px]" />;
}`;
