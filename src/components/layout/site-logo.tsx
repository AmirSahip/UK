import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type SiteLogoProps = {
  variant?: "dark" | "light";
  /** Compact mark + short name as text */
  compact?: boolean;
  /** Larger mark + wordmark for the hero */
  size?: "sm" | "lg";
  className?: string;
  priority?: boolean;
  href?: string | null;
  onClick?: () => void;
};

export function SiteLogo({
  variant = "dark",
  compact = false,
  size = "sm",
  className,
  priority = false,
  href = "/",
  onClick,
}: SiteLogoProps) {
  const content = compact ? (
    <span
      className={cn(
        "inline-flex items-center",
        size === "lg" ? "gap-4 sm:gap-5" : "gap-2.5",
        className
      )}
    >
      <Image
        src="/images/mgm-logo-mark.png"
        alt=""
        width={284}
        height={272}
        priority={priority}
        className={cn(
          "w-auto",
          size === "lg" ? "h-14 sm:h-16 lg:h-[4.5rem]" : "h-8 sm:h-9"
        )}
        aria-hidden
      />
      <span
        className={cn(
          "font-heading font-semibold tracking-[0.06em]",
          size === "lg"
            ? "text-4xl sm:text-5xl lg:text-[3.5rem]"
            : "text-[15px] sm:text-base",
          variant === "light" ? "text-white" : "text-primary"
        )}
      >
        {siteConfig.shortName}
      </span>
    </span>
  ) : (
    <Image
      src={variant === "light" ? "/images/mgm-logo-light.png" : "/images/mgm-logo.png"}
      alt={siteConfig.name}
      width={284}
      height={372}
      priority={priority}
      className={cn("h-full w-auto", className)}
    />
  );

  if (href === null) {
    return content;
  }

  return (
    <Link
      href={href}
      className="inline-flex shrink-0 items-center"
      onClick={onClick}
      aria-label={siteConfig.name}
    >
      {content}
    </Link>
  );
}
