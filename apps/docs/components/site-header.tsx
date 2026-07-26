import Link from "next/link";
import { Github } from "lucide-react";
import { Button } from "@zidniryi/ztheme";
import { LogoMark } from "./logo-mark";
import { ModeToggle } from "./mode-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg ztheme-gradient-primary shadow-premium">
            <LogoMark className="h-4 w-4 text-white" />
          </span>
          <span>ZTheme</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <Link href="/docs" className="transition-colors hover:text-foreground">
            Docs
          </Link>
          <Link href="/docs/components/button" className="transition-colors hover:text-foreground">
            Components
          </Link>
          <Link href="/docs/theming" className="transition-colors hover:text-foreground">
            Theming
          </Link>
        </nav>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" asChild>
            <a href="https://github.com/zidniryi/ztheme" target="_blank" rel="noreferrer" aria-label="GitHub repository">
              <Github className="h-4 w-4" />
            </a>
          </Button>
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
