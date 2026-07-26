import { Avatar, AvatarFallback, AvatarImage } from "@zidniryi/ztheme";

export function AvatarDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
        <AvatarFallback>VC</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>ZT</AvatarFallback>
      </Avatar>
    </div>
  );
}

export const avatarDemoCode = `import { Avatar, AvatarFallback, AvatarImage } from "@zidniryi/ztheme";

export function Example() {
  return (
    <Avatar>
      <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
      <AvatarFallback>VC</AvatarFallback>
    </Avatar>
  );
}`;
