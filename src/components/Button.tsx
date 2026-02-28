import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  withArrow?: boolean;
  className?: string;
}

const Button = ({ href, children, variant = "primary", withArrow = false, className }: ButtonProps) => {
  const base = "inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-md transition-all";
  const variants = {
    primary: "bg-primary text-primary-foreground hover:opacity-90 glow-sm",
    outline: "border border-border text-foreground hover:bg-secondary",
  };

  return (
    <Link to={href} className={cn(base, variants[variant], className)}>
      {children}
      {withArrow && <ArrowRight className="w-4 h-4" />}
    </Link>
  );
};

export default Button;
