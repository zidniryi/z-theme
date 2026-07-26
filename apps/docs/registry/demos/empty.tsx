import { Inbox } from "lucide-react";
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@zidniryi/ztheme";

export function EmptyDemo() {
  return (
    <Empty className="w-full max-w-sm">
      <EmptyHeader>
        <EmptyMedia>
          <Inbox />
        </EmptyMedia>
        <EmptyTitle>No messages yet</EmptyTitle>
        <EmptyDescription>When you receive messages, they'll show up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm" variant="outline">
          Refresh
        </Button>
      </EmptyContent>
    </Empty>
  );
}

export const emptyDemoCode = `import { Inbox } from "lucide-react";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@zidniryi/ztheme";

export function Example() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia><Inbox /></EmptyMedia>
        <EmptyTitle>No messages yet</EmptyTitle>
        <EmptyDescription>When you receive messages, they'll show up here.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}`;
