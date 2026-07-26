import { AspectRatio } from "@zidniryi/ztheme";

export function AspectRatioDemo() {
  return (
    <div className="w-full max-w-sm">
      <AspectRatio ratio={16 / 9} className="ztheme-gradient-primary overflow-hidden rounded-xl">
        <div className="flex h-full w-full items-center justify-center text-sm font-medium text-primary-foreground">
          16:9
        </div>
      </AspectRatio>
    </div>
  );
}

export const aspectRatioDemoCode = `import { AspectRatio } from "@zidniryi/ztheme";

export function Example() {
  return (
    <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-xl bg-muted">
      <img src="/image.jpg" alt="" className="h-full w-full object-cover" />
    </AspectRatio>
  );
}`;
