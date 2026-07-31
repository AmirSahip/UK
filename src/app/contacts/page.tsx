import type { Metadata } from "next";

import { ContactCtaSection } from "@/components/sections/contact-cta-section";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Связаться с MGM Service Company: телефон и WhatsApp. Заявка на консультацию.",
};

export default function ContactsPage() {
  return <ContactCtaSection lead />;
}
