import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SectionCtaProps = {
  href: string;
  label: string;
  className?: string;
};

export function SectionCta({ href, label, className }: SectionCtaProps) {
  return (
    <div className={cn("mt-10 flex justify-start sm:mt-12", className)}>
      <Link
        href={href}
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "h-11 gap-2 rounded-md px-5 text-[14px] font-semibold"
        )}
      >
        {label}
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </div>
  );
}
