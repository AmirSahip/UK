import Link from "next/link";

import { Container } from "@/components/layout/container";
import { navItems, siteConfig } from "@/lib/site-data";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-primary/20 bg-[linear-gradient(180deg,#0b3d73_0%,#0a3260_100%)] text-white">
      <div
        className="pointer-events-none absolute -right-20 top-0 size-56 rounded-full bg-brand-accent/20 blur-3xl"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-15" aria-hidden />
      <Container className="relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="font-heading text-[16px] font-semibold tracking-[-0.02em]">
              {siteConfig.name}
            </p>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/70">
              Обслуживаем жилые комплексы так, чтобы во дворе было зелено, а в заявках — порядок
              и скорость.
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-accent">
              Навигация
            </p>
            <ul className="mt-5 columns-2 gap-x-8 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14px] text-white/75 transition-colors hover:text-brand-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-accent">
              Контакты
            </p>
            <ul className="mt-5 space-y-3 text-[14px] text-white/75">
              <li>
                <a href={siteConfig.phoneHref} className="hover:text-brand-accent">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-accent"
                >
                  {siteConfig.whatsapp}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-white/15 pt-8 text-[13px] text-white/55">
          © {year} {siteConfig.name}. Домам — порядок, жителям — хорошее настроение.
        </p>
      </Container>
    </footer>
  );
}
