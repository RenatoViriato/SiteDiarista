"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  createCustomQuoteWhatsAppUrl,
  CUSTOM_SERVICES,
  CUSTOM_SERVICE_PRICING,
  formatBRL,
  type QuoteContactType,
} from "@/lib/agency-data";

interface QuoteRequestDialogProps {
  open: boolean;
  initialServiceName: string;
  onOpenChange: (open: boolean) => void;
}

export function QuoteRequestDialog({
  open,
  initialServiceName,
  onOpenChange,
}: QuoteRequestDialogProps) {
  const [name, setName] = useState("");
  const [serviceName, setServiceName] = useState(initialServiceName);
  const [contactType, setContactType] = useState<QuoteContactType | "">("");
  const [neighborhood, setNeighborhood] = useState("");
  const [formError, setFormError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedNeighborhood = neighborhood.trim();

    if (
      !trimmedName ||
      !serviceName ||
      !contactType ||
      !trimmedNeighborhood
    ) {
      setFormError("Preencha todos os campos para continuar.");
      return;
    }

    setFormError("");
    const whatsappUrl = createCustomQuoteWhatsAppUrl({
      name: trimmedName,
      serviceName,
      contactType,
      neighborhood: trimmedNeighborhood,
    });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Solicitar orçamento</DialogTitle>
          <DialogDescription>
            Preencha seus dados. O WhatsApp abrirá com a mensagem pronta para
            você confirmar o envio.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="quote-name">👤 Nome</Label>
            <Input
              id="quote-name"
              name="name"
              autoComplete="name"
              minLength={3}
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Seu nome completo"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="quote-service">🧹 Serviço desejado</Label>
            <select
              id="quote-service"
              name="serviceName"
              required
              value={serviceName}
              onChange={(event) => setServiceName(event.target.value)}
              className="border-input bg-background focus-visible:border-ring focus-visible:ring-ring/50 h-9 w-full rounded-md border px-3 text-sm shadow-xs outline-none focus-visible:ring-[3px]"
            >
              <option value="" disabled>
                Selecione um serviço
              </option>
              {CUSTOM_SERVICES.map((service) => (
                <option key={service.title} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quote-contact-type">👥 Você é</Label>
            <select
              id="quote-contact-type"
              name="contactType"
              required
              value={contactType}
              onChange={(event) => {
                const value = event.target.value;
                if (value === "Cliente" || value === "Profissional") {
                  setContactType(value);
                } else {
                  setContactType("");
                }
              }}
              className="border-input bg-background focus-visible:border-ring focus-visible:ring-ring/50 h-9 w-full rounded-md border px-3 text-sm shadow-xs outline-none focus-visible:ring-[3px]"
            >
              <option value="" disabled>
                Selecione uma opção
              </option>
              <option value="Cliente">Cliente</option>
              <option value="Profissional">Profissional</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quote-neighborhood">📍 Bairro</Label>
            <Input
              id="quote-neighborhood"
              name="neighborhood"
              autoComplete="address-level3"
              minLength={2}
              required
              value={neighborhood}
              onChange={(event) => setNeighborhood(event.target.value)}
              placeholder="Seu bairro"
            />
          </div>

          {serviceName ? (
            <div className="overflow-hidden rounded-xl border border-brand-100">
              <table className="w-full text-left text-sm">
                <caption className="bg-brand-50 px-3 py-2 text-left text-sm font-bold text-brand-800">
                  Preços — {serviceName}
                </caption>
                <thead className="bg-brand-50/60 text-xs text-brand-700">
                  <tr>
                    <th scope="col" className="px-3 py-2 font-semibold">
                      Duração
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-2 text-right font-semibold"
                    >
                      Valor
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-100">
                  {CUSTOM_SERVICE_PRICING.map(({ duration, price }) => (
                    <tr key={duration}>
                      <th
                        scope="row"
                        className="px-3 py-2 font-medium text-slate-700"
                      >
                        {duration}
                      </th>
                      <td className="px-3 py-2 text-right font-extrabold text-slate-900">
                        {formatBRL(price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {formError ? (
            <p role="alert" className="text-sm font-medium text-red-600">
              {formError}
            </p>
          ) : null}

          <DialogFooter>
            <Button
              type="submit"
              className="h-11 w-full rounded-xl bg-[#25D366] font-bold text-white hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="size-4" />
              Enviar para o WhatsApp
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
