import { Building2, ClipboardList, ShieldCheck } from "lucide-react";

import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { FadeIn } from "@/components/motion/fade-in";
import { SurfaceCard } from "@/components/ui/surface-card";

const pillars = [
  {
    title: "Регламенты и контроль",
    text: "Планово-предупредительные работы, журналы осмотров и фиксация выполненных заявок в единой системе.",
    icon: ClipboardList,
  },
  {
    title: "Ответственность на объекте",
    text: "За каждым домом закреплён инженер-куратор и смена диспетчеров с прямой связью с бригадами.",
    icon: Building2,
  },
  {
    title: "Открытая отчётность",
    text: "Ежемесячные отчёты для заказчика: выполненные работы, инциденты, рекомендации по модернизации.",
    icon: ShieldCheck,
  },
] as const;

type CompanySectionProps = {
  lead?: boolean;
};

export function CompanySection({ lead = false }: CompanySectionProps) {
  return (
    <SectionShell
      id="about"
      tone="sky"
      divider={lead ? "none" : "top"}
      className={lead ? "pt-16 sm:pt-20 lg:pt-24" : undefined}
    >
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
        <FadeIn className="lg:col-span-5">
          <SectionHeader
            eyebrow="О компании"
            title="Инженерная дисциплина и предсказуемый сервис"
            description="MGM Service Company специализируется на эксплуатации многоквартирных домов и жилых комплексов. Мы обеспечиваем бесперебойную эксплуатацию инженерных систем, круглосуточную диспетчерскую поддержку и прозрачную отчётность для управляющих компаний и собственников."
            className="mb-0 lg:mb-0"
          />
        </FadeIn>

        <div className="grid gap-5 lg:col-span-7">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.title} delay={index * 0.06}>
                <SurfaceCard as="article" className="p-6 lg:p-8">
                  <div className="flex gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-primary/5 text-primary">
                      <Icon className="size-5 stroke-[1.5]" aria-hidden />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </SurfaceCard>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
