import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionShell } from "@/components/layout/section-shell";
import { FadeIn } from "@/components/motion/fade-in";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function ContactCtaSection({ lead = false }: { lead?: boolean }) {
  return (
    <SectionShell
      id="contacts"
      tone="muted"
      divider={lead ? "none" : "top"}
      className={cn(lead && "pt-16 sm:pt-20 lg:pt-24", "pb-24 lg:pb-32")}
    >
      <div className="grid gap-16 lg:grid-cols-12 lg:items-end lg:gap-20">
        <FadeIn className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Связаться с нами
          </p>
          <h2 className="mt-4 text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.025em] text-primary sm:text-4xl lg:text-[2.5rem]">
            Обсудим обслуживание вашего объекта
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-muted-foreground">
            Подготовим коммерческое предложение, перечень работ и формат отчётности. Первая
            консультация — бесплатно.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href={`mailto:${siteConfig.email}?subject=Заявка на консультацию`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-md px-8 text-[15px] font-semibold"
              )}
            >
              Оставить заявку
            </Link>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-primary"
            >
              Позвонить: {siteConfig.phone}
              <ArrowRight className="size-4" aria-hidden />
            </a>
          </div>
        </FadeIn>

        <FadeIn className="lg:col-span-5" delay={0.08}>
          <dl className="divide-y divide-border border-y border-border bg-white">
            <div className="px-0 py-6 lg:px-6">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Телефон
              </dt>
              <dd className="mt-2">
                <a
                  href={siteConfig.phoneHref}
                  className="text-[17px] font-medium text-primary hover:underline"
                >
                  {siteConfig.phone}
                </a>
              </dd>
            </div>
            <div className="px-0 py-6 lg:px-6">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Email
              </dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-[17px] font-medium text-primary hover:underline"
                >
                  {siteConfig.email}
                </a>
              </dd>
            </div>
            <div className="px-0 py-6 lg:px-6">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Офис
              </dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                {siteConfig.address}
              </dd>
            </div>
          </dl>
        </FadeIn>
      </div>
    </SectionShell>
  );
}
