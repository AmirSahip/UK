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
        "rounded-2xl border border-white/90 bg-white/90",
        "shadow-[0_12px_32px_-20px_rgba(14,92,168,0.35)]",
        "transition-[transform,box-shadow,border-color] duration-300 ease-out",
        "hover:-translate-y-1.5 hover:border-brand-accent/30 hover:shadow-[0_18px_40px_-18px_rgba(30,201,138,0.35)]",
        className
      )}
    >
      {children}
    </Component>
  );
}

export const surfaceCardClassName =
  "rounded-2xl border border-white/90 bg-white/90 shadow-[0_12px_32px_-20px_rgba(14,92,168,0.35)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-brand-accent/25 hover:shadow-[0_16px_36px_-18px_rgba(30,201,138,0.3)]";
