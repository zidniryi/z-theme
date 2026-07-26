import { Tabs, TabsContent, TabsList, TabsTrigger } from "@zidniryi/ztheme";

export function TabsDemo() {
  return (
    <Tabs defaultValue="account" className="w-[300px]">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="text-sm text-muted-foreground">
        Update your account details here.
      </TabsContent>
      <TabsContent value="password" className="text-sm text-muted-foreground">
        Change your password here.
      </TabsContent>
    </Tabs>
  );
}

export const tabsDemoCode = `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@zidniryi/ztheme";

export function Example() {
  return (
    <Tabs defaultValue="account" className="w-[300px]">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Update your account details here.</TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
    </Tabs>
  );
}`;
