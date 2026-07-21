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
            "flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-px w-10 bg-brand-accent" aria-hidden />
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {eyebrow}
          </p>
        </div>
      ) : null}
      <h2
        className={cn(
          "font-semibold tracking-[-0.025em] text-primary",
          eyebrow ? "mt-4" : "",
          "text-[1.75rem] leading-[1.12] sm:text-4xl lg:text-[2.5rem]"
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
