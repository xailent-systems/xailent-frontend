import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface TypographyProps {
  children: ReactNode;
  className?: string;
}

export const Heading = ({ children, className }: TypographyProps) => (
  <h2 className={cn("text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight", className)}>
    {children}
  </h2>
);

export const Eyebrow = ({ children, className }: TypographyProps) => (
  <span className={cn("inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3", className)}>
    {children}
  </span>
);

export const Body = ({ children, className }: TypographyProps) => (
  <p className={cn("text-lg text-muted-foreground leading-relaxed", className)}>
    {children}
  </p>
);
