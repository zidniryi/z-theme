import Link from "next/link";
import { ArrowRight, Github, Layers, Palette, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { registry } from "../registry";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Progress,
  Switch,
} from "@zidniryi/ztheme";

const principles = [
  { icon: Layers, title: "Simplicity First", body: "Every component removes unnecessary complexity while staying highly functional." },
  { icon: Palette, title: "Consistency Everywhere", body: "Spacing, color, typography, and motion always feel like one unified system." },
  { icon: Sparkles, title: "Beautiful Defaults", body: "Attractive interfaces out of the box — no fighting the defaults to look good." },
  { icon: Zap, title: "Developer Happiness", body: "Intuitive, composable, predictable APIs that are genuinely enjoyable to use." },
  { icon: ShieldCheck, title: "Accessibility Built-In", body: "WCAG AA+ by default, powered by Radix UI primitives under every component." },
  { icon: ArrowRight, title: "Performance Matters", body: "Lightweight, responsive, and optimized for speed on every platform." },
];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-60"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, hsl(var(--foreground) / 0.08) 0%, transparent 70%)",
          }}
        />
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 pb-20 pt-24 text-center">
          <Badge variant="outline" className="gap-1.5 py-1">
            <Sparkles className="h-3 w-3" /> Open source · MIT licensed
          </Badge>
          <h1 className="text-balance text-5xl font-semibold tracking-tight sm:text-6xl">
            Beautiful by default.
            <br />
            <span className="ztheme-gradient-primary bg-clip-text text-transparent">Powerful by design.</span>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            ZTheme is a next-generation, open-source design system — more elegant than Bootstrap, more
            flexible than Material Design, more customizable than shadcn/ui.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" variant="gradient" asChild>
              <Link href="/docs">
                Get started <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://github.com/zidniryi/ztheme" target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" /> Star on GitHub
              </a>
            </Button>
          </div>
          <code className="mt-4 rounded-lg border border-border bg-muted px-4 py-2 text-sm text-muted-foreground">
            npm install @zidniryi/ztheme
          </code>
        </div>

        <div className="mx-auto max-w-5xl px-6 pb-24">
          <div className="grid gap-4 rounded-2xl border border-border bg-card p-6 shadow-xl sm:grid-cols-2 lg:grid-cols-3">
            <Card className="sm:col-span-2 lg:col-span-1">
              <CardHeader>
                <CardTitle>Upgrade to Pro</CardTitle>
                <CardDescription>Unlock every component.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Progress value={68} />
                <Button variant="gradient" className="w-full">
                  Upgrade now
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex-row items-center gap-3 space-y-0">
                <Avatar>
                  <AvatarImage src="https://github.com/vercel.png" alt="teammate" />
                  <AvatarFallback>ZT</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-base">Zidni Ryi</CardTitle>
                  <CardDescription>Maintainer</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge>Core Team</Badge>
                <Badge variant="secondary">Design</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Notifications</CardTitle>
                <CardDescription>Manage how you're notified.</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between text-sm">
                <span>Push notifications</span>
                <Switch defaultChecked />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight">Six principles. One system.</h2>
          <p className="mt-3 text-muted-foreground">
            Every component in ZTheme is built to feel premium, modern, and unmistakably consistent.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 font-medium">{title}</h3>
              <p className="text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-28 text-center">
        <div className="rounded-2xl border border-border bg-card p-12 shadow-xl">
          <h2 className="text-2xl font-semibold tracking-tight">
            {Object.keys(registry).length} components. Zero visual guesswork.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            Forms, overlays, feedback, navigation, and data display — every component shares the same
            tokens, so your product feels like one coherent whole.
          </p>
          <Button size="lg" variant="gradient" className="mt-6" asChild>
            <Link href="/docs/components/button">
              Browse components <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
