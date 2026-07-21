import { Container } from "@/components/layout/container";
import { clientLogos } from "@/lib/site-data";

export function ClientsSection() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-white py-12 sm:py-14">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,#f3f5f8_50%,transparent_100%)] opacity-80"
        aria-hidden
      />
      <Container className="relative">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Нам доверяют управляющие компании и девелоперы
        </p>
        <ul className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {clientLogos.map((name) => (
            <li key={name}>
              <div className="flex h-[4.25rem] items-center justify-center rounded-lg border border-border/70 bg-[#fafbfc] px-3 text-center text-[12px] font-semibold leading-tight tracking-tight text-foreground/40 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:bg-white hover:text-primary/75 hover:shadow-sm sm:h-[4.5rem] sm:text-[13px]">
                {name}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
