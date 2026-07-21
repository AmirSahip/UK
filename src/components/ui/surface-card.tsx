import { cn } from "@/lib/utils";

type SurfaceCardProps = {
  children: React.ReactNode;
  className?: string;
  as?: "article" | "div";
};

export function SurfaceCard({
  children,
  className,
  as: Component = "div",
}: SurfaceCardProps) {
  return (
    <Component
      className={cn(
        "rounded-lg border border-border bg-white shadow-sm",
        "transition-[transform,box-shadow,border-color] duration-300 ease-out",
        "hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/[0.05]",
        className
      )}
    >
      {children}
    </Component>
  );
}

export const surfaceCardClassName =
  "rounded-lg border border-border bg-white shadow-sm transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/15 hover:shadow-md";
