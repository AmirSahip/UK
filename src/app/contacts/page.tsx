import type { Metadata } from "next";

import { ContactCtaSection } from "@/components/sections/contact-cta-section";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Связаться со «Статус-Дом»: телефон, email и офис в Алматы. Заявка на консультацию.",
};

export default function ContactsPage() {
  return <ContactCtaSection lead />;
}
