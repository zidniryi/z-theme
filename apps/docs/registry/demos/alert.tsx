import { Terminal } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@zidniryi/ztheme";

export function AlertDemo() {
  return (
    <Alert className="max-w-md">
      <Terminal />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
    </Alert>
  );
}

export const alertDemoCode = `import { Terminal } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@zidniryi/ztheme";

export function Example() {
  return (
    <Alert>
      <Terminal />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
    </Alert>
  );
}`;
