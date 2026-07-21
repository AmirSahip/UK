"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/layout/container";
import { Button, buttonVariants } from "@/components/ui/button";
import { navItems, siteConfig } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <Container>
        <div className="flex h-14 items-center gap-4 lg:gap-6">
          <Link
            href="/"
            className="shrink-0 text-[15px] font-semibold tracking-[-0.02em] text-primary"
            onClick={() => setOpen(false)}
          >
            {siteConfig.name}
          </Link>

          <nav
            className="hidden min-w-0 flex-1 items-center justify-center gap-5 lg:flex xl:gap-7"
            aria-label="Основная навигация"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "shrink-0 text-[13px] font-medium transition-colors hover:text-primary",
                  isActive(item.href) ? "text-primary" : "text-foreground/75"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-4 lg:gap-5 xl:gap-6">
            <a
              href={siteConfig.phoneHref}
              className="hidden items-center gap-2 whitespace-nowrap text-[13px] font-medium tabular-nums text-primary lg:inline-flex"
            >
              <Phone className="size-3.5 shrink-0" aria-hidden />
              {siteConfig.phone}
            </a>
            <Link
              href="/contacts"
              className={cn(
                buttonVariants({ size: "sm" }),
                "h-9 shrink-0 rounded-md px-4 text-[13px] font-semibold"
              )}
            >
              Консультация
            </Link>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-expanded={open}
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </Container>

      <div
        className={cn(
          "border-t border-border bg-white lg:hidden",
          open ? "block" : "hidden"
        )}
      >
        <Container className="py-6">
          <nav className="flex flex-col gap-1" aria-label="Мобильная навигация">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "py-2.5 text-[15px] font-medium hover:text-primary",
                  isActive(item.href) ? "text-primary" : "text-foreground/85"
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={siteConfig.phoneHref}
              className="mt-4 flex items-center gap-2 border-t border-border pt-4 text-[15px] font-medium tabular-nums text-primary"
            >
              <Phone className="size-4 shrink-0" />
              {siteConfig.phone}
            </a>
          </nav>
        </Container>
      </div>
    </header>
  );
}
