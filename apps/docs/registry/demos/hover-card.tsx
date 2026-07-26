import { Avatar, AvatarFallback, AvatarImage, Button, HoverCard, HoverCardContent, HoverCardTrigger } from "@zidniryi/ztheme";

export function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link">@zidniryi</Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="flex gap-3">
          <Avatar>
            <AvatarImage src="https://github.com/vercel.png" alt="zidniryi" />
            <AvatarFallback>ZT</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">@zidniryi</h4>
            <p className="text-sm text-muted-foreground">Maintainer of ZTheme — beautiful by default.</p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

export const hoverCardDemoCode = `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@zidniryi/ztheme";

export function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger>@zidniryi</HoverCardTrigger>
      <HoverCardContent>Maintainer of ZTheme.</HoverCardContent>
    </HoverCard>
  );
}`;
