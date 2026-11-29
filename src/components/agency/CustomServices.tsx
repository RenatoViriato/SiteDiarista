"use client";

import {
  Building2,
  HardHat,
  Heart,
  Home,
  MessageCircle,
  SprayCan,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BOOKING_WHATSAPP_NUMBER } from "@/lib/agency-data";

const CUSTOM_SERVICES: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: SprayCan,
    title: "Total Service",
    description: "Levamos tudo o que é necessário para realizar a limpeza.",
  },
  {
    icon: Building2,
    title: "Diária comercial",
    description: "Limpeza para escritórios e espaços comerciais, sob medida.",
  },
  {
    icon: Home,
    title: "Diária residencial",
    description: "Um cuidado especial para sua casa e para a sua rotina.",
  },
  {
    icon: HardHat,
    title: "Diária pós-obra",
    description: "A limpeza que seu espaço precisa depois da reforma.",
  },
  {
    icon: Heart,
    title: "Cuidador de idosos",
    description:
      "Acompanhamento e apoio à rotina, alinhados com as necessidades da família.",
  },
  {
    icon: Users,
    title: "Amigo Feliz — filho ou neto de aluguel",
    description:
      "Companhia para conversar, fazer atividades e compartilhar bons momentos.",
  },
];

const quoteMessage =
  "Olá! Gostaria de um orçamento grátis e personalizado. Podemos conversar sobre o serviço que preciso?";

/** Serviços personalizados que precisam de orçamento direto com a equipe. */
export function CustomServices() {
  const whatsappUrl = `https://wa.me/${BOOKING_WHATSAPP_NUMBER}?text=${encodeURIComponent(quoteMessage)}`;

  return (
    <section
      aria-label="Serviços personalizados"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-brand-700">
          Orçamento grátis · serviço personalizado
        </span>
        <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Um cuidado feito para você
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Da limpeza completa à companhia no dia a dia, conte para nós o que
          precisa. Preparamos uma proposta personalizada, sem custo e sem
          compromisso.
        </p>
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {CUSTOM_SERVICES.map(({ icon: Icon, title, description }) => (
          <li
            key={title}
            className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Icon className="size-5" strokeWidth={1.9} />
            </span>
            <h3 className="mt-4 text-base font-extrabold text-slate-900">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-8 text-center">
        <Button
          asChild
          className="h-12 rounded-xl bg-[#25D366] px-7 font-extrabold text-white shadow-md hover:bg-[#1ebe5d]"
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="size-4" />
            Pedir orçamento grátis pelo WhatsApp
          </a>
        </Button>
      </div>
    </section>
  );
}
