"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CUSTOM_SERVICES } from "@/lib/agency-data";

/** Serviços personalizados que precisam de orçamento direto com a equipe. */
export function CustomServices({
  onRequestQuote,
}: {
  onRequestQuote: (serviceName?: string) => void;
}) {
  return (
    <section
      id="servicos"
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
        {CUSTOM_SERVICES.map(
          ({ icon: Icon, title, description, image, imageAlt }) => (
            <li
              key={title}
              className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              {image ? (
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={image}
                    alt={imageAlt ?? ""}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <div className="p-5 sm:p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="size-5" strokeWidth={1.9} />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-4 w-full rounded-xl font-bold text-brand-700"
                  onClick={() => onRequestQuote(title)}
                >
                  Ver orçamento
                </Button>
              </div>
            </li>
          )
        )}
      </ul>

      <div className="mt-8 text-center">
        <Button
          type="button"
          onClick={() => onRequestQuote()}
          className="h-12 rounded-xl bg-[#25D366] px-7 font-extrabold text-white shadow-md hover:bg-[#1ebe5d]"
        >
          <MessageCircle className="size-4" />
          Pedir orçamento grátis
        </Button>
      </div>
    </section>
  );
}
