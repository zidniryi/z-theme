import * as React from "react";
import { cn } from "../lib/utils";

export interface ShimmerProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Shimmer = React.forwardRef<HTMLDivElement, ShimmerProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("relative overflow-hidden rounded-lg bg-muted", className)}
      {...props}
    >
      {children}
      <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
    </div>
  ),
);
Shimmer.displayName = "Shimmer";
