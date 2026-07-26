import { Shimmer } from "@zidniryi/ztheme";

export function ShimmerDemo() {
  return (
    <div className="flex items-center gap-4">
      <Shimmer className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Shimmer className="h-4 w-[200px]" />
        <Shimmer className="h-4 w-[160px]" />
      </div>
    </div>
  );
}

export const shimmerDemoCode = `import { Shimmer } from "@zidniryi/ztheme";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <Shimmer className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Shimmer className="h-4 w-[200px]" />
        <Shimmer className="h-4 w-[160px]" />
      </div>
    </div>
  );
}`;
