import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function ContactCtaSection({ lead = false }: { lead?: boolean }) {
  return (
    <section
      id="contacts"
      className={cn(
        "relative overflow-hidden border-t border-border/60",
        lead ? "pt-16 sm:pt-20 lg:pt-24" : "pt-20 sm:pt-24 lg:pt-28",
        "pb-24 lg:pb-32"
      )}
    >
      <div
        className="absolute inset-0 bg-[linear-gradient(135deg,#0e5ca8_0%,#1478c8_42%,#1ec98a_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 top-10 size-64 rounded-full bg-sunny/30 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-10 bottom-0 size-72 rounded-full bg-sky/25 blur-3xl"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-20" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-end lg:gap-16 lg:px-8">
        <FadeIn className="lg:col-span-7">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/75">
            Давайте познакомимся
          </p>
          <h2 className="mt-4 font-heading text-[1.85rem] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.6rem]">
            Расскажите о своём доме — сделаем жизнь в нём проще
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-white/80">
            Подготовим предложение, перечень работ и формат отчётности. Первая консультация —
            бесплатно и по делу.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href={`mailto:${siteConfig.email}?subject=Заявка на консультацию`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-xl bg-sunny px-8 text-[15px] font-semibold text-white hover:bg-[#ff8d5c] hover:scale-[1.02]"
              )}
            >
              Оставить заявку
            </Link>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-white transition-all hover:gap-3"
            >
              Позвонить: {siteConfig.phone}
              <ArrowRight className="size-4" aria-hidden />
            </a>
          </div>
        </FadeIn>

        <FadeIn className="lg:col-span-5" delay={0.08}>
          <dl className="overflow-hidden rounded-2xl border border-white/25 bg-white/12 backdrop-blur-md">
            <div className="border-b border-white/15 px-6 py-5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/65">
                Телефон
              </dt>
              <dd className="mt-2">
                <a
                  href={siteConfig.phoneHref}
                  className="text-[17px] font-medium text-white hover:underline"
                >
                  {siteConfig.phone}
                </a>
              </dd>
            </div>
            <div className="border-b border-white/15 px-6 py-5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/65">
                Email
              </dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-[17px] font-medium text-white hover:underline"
                >
                  {siteConfig.email}
                </a>
              </dd>
            </div>
            <div className="px-6 py-5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/65">
                Офис
              </dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-white/85">
                {siteConfig.address}
              </dd>
            </div>
          </dl>
        </FadeIn>
      </div>
    </section>
  );
}
