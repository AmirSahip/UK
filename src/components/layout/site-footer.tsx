import Link from "next/link";

import { Container } from "@/components/layout/container";
import { navItems, siteConfig } from "@/lib/site-data";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-white">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="text-[15px] font-semibold tracking-[-0.02em] text-primary">
              {siteConfig.name}
            </p>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
              Профессиональное обслуживание жилых комплексов: инженерные системы, территория
              и круглосуточная поддержка жителей.
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Навигация
            </p>
            <ul className="mt-5 columns-2 gap-x-8 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14px] text-foreground/75 transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Контакты
            </p>
            <ul className="mt-5 space-y-3 text-[14px] text-muted-foreground">
              <li>
                <a href={siteConfig.phoneHref} className="hover:text-primary">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                  {siteConfig.email}
                </a>
              </li>
              <li className="leading-relaxed">{siteConfig.address}</li>
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-border pt-8 text-[13px] text-muted-foreground">
          © {year} {siteConfig.name}. Все права защищены.
        </p>
      </Container>
    </footer>
  );
}
