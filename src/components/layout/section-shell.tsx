import { cn } from "@/lib/utils";

import { Container } from "./container";

type SectionShellProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  tone?: "default" | "muted" | "subtle";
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
        "py-20 sm:py-24 lg:py-32",
        tone === "muted" && "bg-[#f3f5f8]",
        tone === "subtle" && "bg-[#eef1f6]",
        tone === "default" && "bg-white",
        divider === "top" && "border-t border-border",
        className
      )}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
