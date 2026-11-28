import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
};

export function ExternalLink({ href, children, className = "", arrow = true }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-0.5 ${className}`}
    >
      {children}
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-3.5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
