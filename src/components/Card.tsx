import { Link } from "react-router-dom";
import { Cloud, Shield, Lock, Brain, Network, LucideIcon, ArrowRight } from "lucide-react";
import { FadeIn } from "@/sections/SectionPrimitives";

const iconMap: Record<string, LucideIcon> = { Cloud, Shield, Lock, Brain, Network };

interface CardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  index: number;
}

const Card = ({ title, description, icon, href, index }: CardProps) => {
  const Icon = iconMap[icon] || Cloud;

  return (
    <FadeIn delay={index * 0.08}>
      <Link
        to={href}
        className="group block p-6 rounded-lg border border-border bg-card hover:border-glow transition-all duration-300 h-full"
      >
        <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-sm transition-shadow">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{description}</p>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider group-hover:gap-2.5 transition-all">
          Learn more <ArrowRight className="w-3 h-3" />
        </span>
      </Link>
    </FadeIn>
  );
};

export default Card;
