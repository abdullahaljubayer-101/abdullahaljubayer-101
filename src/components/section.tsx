import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

/** A page section with its label in a left column on wide screens. */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid gap-6 border-t border-line py-14 sm:py-16 md:grid-cols-[10rem_1fr] md:gap-10"
    >
      <h2
        id={`${id}-title`}
        className="font-mono text-xs uppercase tracking-[0.14em] text-muted md:pt-1"
      >
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
