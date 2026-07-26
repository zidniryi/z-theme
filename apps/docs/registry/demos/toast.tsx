"use client";

import { Button, Toaster, useToast } from "@zidniryi/ztheme";

export function ToastDemo() {
  const { toast } = useToast();

  return (
    <>
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: "Scheduled: Catch up",
            description: "Friday, February 10 at 5:57 PM",
          })
        }
      >
        Show toast
      </Button>
      <Toaster />
    </>
  );
}

export const toastDemoCode = `import { Button, Toaster, useToast } from "@zidniryi/ztheme";

export function Example() {
  const { toast } = useToast();

  return (
    <>
      <Button
        onClick={() =>
          toast({ title: "Scheduled: Catch up", description: "Friday, February 10 at 5:57 PM" })
        }
      >
        Show toast
      </Button>
      {/* Render once near the root of your app */}
      <Toaster />
    </>
  );
}`;
