import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@zidniryi/ztheme";

export function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Upgrade to Pro</CardTitle>
        <CardDescription>Unlock every component and priority support.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Billed annually, cancel anytime.</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" variant="gradient">
          Upgrade
        </Button>
      </CardFooter>
    </Card>
  );
}

export const cardDemoCode = `import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@zidniryi/ztheme";

export function Example() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Upgrade to Pro</CardTitle>
        <CardDescription>Unlock every component and priority support.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Billed annually, cancel anytime.</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" variant="gradient">Upgrade</Button>
      </CardFooter>
    </Card>
  );
}`;
