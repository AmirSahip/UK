import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  align = "left",
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        "mb-14 max-w-3xl lg:mb-16",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            "inline-flex items-center gap-2.5",
            align === "center" && "mx-auto"
          )}
        >
          <span
            className="size-2.5 rotate-45 bg-brand-accent/90 shadow-[0_0_0_3px_rgba(42,157,120,0.12)]"
            aria-hidden
          />
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary/80">
            {eyebrow}
          </p>
        </div>
      ) : null}
      <h2
        className={cn(
          "font-heading font-semibold tracking-[-0.03em] text-primary",
          eyebrow ? "mt-4" : "",
          "text-[1.8rem] leading-[1.1] sm:text-4xl lg:text-[2.6rem]"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-[17px] leading-[1.7] text-muted-foreground sm:text-lg",
            align === "center" ? "mx-auto" : "max-w-2xl"
          )}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
