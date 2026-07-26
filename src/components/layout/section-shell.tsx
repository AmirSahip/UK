import { cn } from "@/lib/utils";

import { Container } from "./container";

type SectionShellProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  tone?: "default" | "muted" | "subtle" | "sky" | "mint" | "sun";
  divider?: "none" | "top";
};

export function SectionShell({
  id,
  children,
  className,
  containerClassName,
  tone = "default",
  divider = "top",
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-20 sm:py-24 lg:py-32",
        tone === "default" && "bg-white/70",
        tone === "muted" && "bg-atmosphere-sky",
        tone === "subtle" && "bg-atmosphere-mint",
        tone === "sky" && "bg-atmosphere-sky",
        tone === "mint" && "bg-atmosphere-mint",
        tone === "sun" && "bg-atmosphere-sun",
        divider === "top" && "border-t border-border/70",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40" aria-hidden />
      <Container className={cn("relative", containerClassName)}>{children}</Container>
    </section>
  );
}
