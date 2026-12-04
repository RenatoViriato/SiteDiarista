/**
 * Camada de dados e regras de negócio da Agência de Diaristas.
 *
 * Serviços personalizados e links de orçamento para o WhatsApp.
 * O catálogo e a API de agendamento tradicionais são mantidos apenas para
 * compatibilidade com o fluxo legado, fora da navegação principal do site.
 */

import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Heart,
  Home,
  SprayCan,
  HardHat,
  Users,
} from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

/* ────────────────────────────── Tipos ────────────────────────────── */

export interface DurationOption {
  id: string;
  /** Ex.: "4 horas", "6 horas", "8 horas" */
  label: string;
  description: string;
  price: number;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  /** Menor preço disponível — "A partir de R$ XX" */
  startingPrice: number;
  popular?: boolean;
  /** Foto exibida no topo do card (opcional) */
  image?: string;
  /** Texto alternativo da foto */
  imageAlt?: string;
  durations: DurationOption[];
}

export interface CustomerData {
  name: string;
  phone: string;
  address: string;
  number: string;
  neighborhood: string;
  notes: string;
}

export interface BookingData {
  serviceId: string;
  durationId: string;
  /** ISO "yyyy-MM-dd" */
  dateISO: string;
  timeSlotId: string;
  customer: CustomerData;
}

export interface BookingConfirmation {
  protocol: string;
  estimatedTotal: number;
}

export interface BookingDay {
  date: Date;
  iso: string;
  weekday: string;
  dayNumber: string;
  month: string;
  isSunday: boolean;
  isToday: boolean;
}

export interface TimeSlot {
  id: string;
  label: string;
}

export const BOOKING_WHATSAPP_NUMBER = "5521971896013";
export const PROFESSIONAL_WHATSAPP_NUMBER = "5521995649813";

/* ──────────────────────────── Serviços ───────────────────────────── */

export const SERVICES: Service[] = [
  {
    id: "diaria-residencial",
    name: "Diária residencial",
    description:
      "Limpeza completa da casa: quartos, cozinha, banheiros e áreas comuns.",
    icon: Home,
    startingPrice: 180,
    popular: true,
    image: "/servico-diaria-residencial.jpg",
    imageAlt:
      "Profissional da R&R Casa em Ordem limpando a bancada de uma sala de estar clara e organizada",
    durations: [
      {
        id: "res-4h",
        label: "4 horas",
        description: "Ideal para a manutenção do dia a dia",
        price: 180,
      },
      {
        id: "res-6h",
        label: "6 horas",
        description: "Limpeza mais completa de todos os cômodos",
        price: 220,
      },
      {
        id: "res-8h",
        label: "8 horas",
        description: "Casa inteira impecável, com calma e capricho",
        price: 250,
      },
    ],
  },
  {
    id: "limpeza-pesada",
    name: "Limpeza pesada",
    description:
      "Higienização profunda contra gordura, mofo e acúmulo em cantos difíceis.",
    icon: SprayCan,
    startingPrice: 180,
    image: "/limpeza-pesada.png",
    imageAlt: "Profissional usando luvas para limpar uma superfície durante uma limpeza pesada",
    durations: [
      {
        id: "pes-4h",
        label: "4 horas",
        description: "Limpeza pesada em ambientes específicos",
        price: 180,
      },
      {
        id: "pes-6h",
        label: "6 horas",
        description: "Cozinha e banheiros com atenção redobrada",
        price: 220,
      },
      {
        id: "pes-8h",
        label: "8 horas",
        description: "Limpeza profunda em toda a casa",
        price: 250,
      },
    ],
  },
  {
    id: "limpeza-pos-obra",
    name: "Limpeza pós-obra",
    description:
      "Remoção de poeira fina, resíduos e detritos após reformas e obras.",
    icon: HardHat,
    startingPrice: 180,
    image: "/limpeza-pos-obra.png",
    imageAlt: "Profissional varrendo resíduos em um imóvel após uma obra",
    durations: [
      {
        id: "obra-4h",
        label: "4 horas",
        description: "Limpeza pós-obra em ambientes compactos",
        price: 180,
      },
      {
        id: "obra-6h",
        label: "6 horas",
        description: "Ambientes compactos recém-reformados",
        price: 220,
      },
      {
        id: "obra-8h",
        label: "8 horas",
        description: "Imóvel inteiro após a obra",
        price: 250,
      },
    ],
  },
];

export interface CustomServiceOption {
  icon: LucideIcon;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export const CUSTOM_SERVICE_PRICING = [
  { duration: "8 horas", price: 250 },
  { duration: "6 horas", price: 220 },
  { duration: "4 horas", price: 180 },
] as const;

export const CUSTOM_SERVICES: CustomServiceOption[] = [
  {
    icon: SprayCan,
    title: "Total Service",
    description: "Levamos tudo o que é necessário para realizar a limpeza.",
    image: "/total-service.png?v=20261203",
    imageAlt:
      "Profissional uniformizada ao lado de um carrinho amarelo com materiais de limpeza da R&R.",
  },
  {
    icon: Building2,
    title: "Diária comercial",
    description: "Limpeza para escritórios e espaços comerciais, sob medida.",
    image: "/diaria-comercial.png?v=20261203",
    imageAlt:
      "Profissional uniformizada limpando uma mesa em um escritório.",
  },
  {
    icon: Home,
    title: "Diária residencial",
    description: "Um cuidado especial para sua casa e para a sua rotina.",
    image: "/diaria-residencial.png?v=20261203",
    imageAlt:
      "Profissional de limpeza uniformizada com um cesto de produtos para cuidar da casa.",
  },
  {
    icon: HardHat,
    title: "Diária pós-obra",
    description: "A limpeza que seu espaço precisa depois da reforma.",
    image: "/diaria-pos-obra.png?v=20261203",
    imageAlt:
      "Profissionais uniformizadas limpando o piso de um imóvel após uma obra.",
  },
  {
    icon: Heart,
    title: "Cuidador de idosos",
    description:
      "Acompanhamento e apoio à rotina, alinhados com as necessidades da família.",
    image: "/cuidador-idosos.png?v=20261203",
    imageAlt:
      "Cuidadora uniformizada acompanhando uma idosa em cadeira de rodas.",
  },
  {
    icon: Users,
    title: "Amigo Feliz — filho ou neto de aluguel",
    description:
      "Companhia para conversar, fazer atividades e compartilhar bons momentos.",
    image: "/amigo-feliz.png?v=20261203",
    imageAlt:
      "Um jovem e uma mulher adulta sorrindo e abraçados ao ar livre.",
  },
];

export function getServiceById(id: string | null): Service | undefined {
  if (!id) return undefined;
  return SERVICES.find((s) => s.id === id);
}

export function getDurationById(
  service: Service | undefined,
  id: string | null
): DurationOption | undefined {
  if (!service || !id) return undefined;
  return service.durations.find((d) => d.id === id);
}

export function calculateTotal(
  serviceId: string | null,
  durationId: string | null
): number | undefined {
  const service = getServiceById(serviceId);
  const duration = getDurationById(service, durationId);
  return duration?.price;
}

/* ──────────────────────────── Horários ───────────────────────────── */

export const TIME_SLOTS: TimeSlot[] = [
  { id: "08:00", label: "08:00" },
  { id: "09:00", label: "09:00" },
  { id: "10:00", label: "10:00" },
  { id: "11:00", label: "11:00" },
  { id: "12:00", label: "12:00" },
  { id: "13:00", label: "13:00" },
  { id: "14:00", label: "14:00" },
  { id: "15:00", label: "15:00" },
  { id: "16:00", label: "16:00" },
  { id: "17:00", label: "17:00" },
];

/**
 * Hash determinístico — garante que a mesma data sempre retorne os mesmos
 * horários "ocupados" (simulação estável de uma agenda real).
 */
function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

/** Simula a agenda do dia: ~75% dos horários livres. */
export function isSlotAvailable(dateISO: string, slotId: string): boolean {
  return hashString(`${dateISO}::${slotId}`) % 4 !== 0;
}

/** No dia de hoje, bloqueia horários que já passaram. */
export function isSlotInPast(dateISO: string, slotId: string, now = new Date()): boolean {
  const todayISO = format(now, "yyyy-MM-dd");
  if (dateISO !== todayISO) return false;
  const [hour] = slotId.split(":").map(Number);
  return hour <= now.getHours();
}

/* ───────────────────────────── Datas ─────────────────────────────── */

/** Gera os próximos `days` dias (incluindo hoje) para o seletor de data. */
export function generateBookingDays(days = 14, now = new Date()): BookingDay[] {
  const result: BookingDay[] = [];
  const todayISO = format(now, "yyyy-MM-dd");
  for (let i = 0; i < days; i++) {
    const date = new Date(now);
    date.setDate(now.getDate() + i);
    const iso = format(date, "yyyy-MM-dd");
    result.push({
      date,
      iso,
      weekday: format(date, "EEE", { locale: ptBR })
        .replace(".", "")
        .toUpperCase(),
      dayNumber: format(date, "dd"),
      month: format(date, "MMM", { locale: ptBR })
        .replace(".", "")
        .toUpperCase(),
      isSunday: date.getDay() === 0,
      isToday: iso === todayISO,
    });
  }
  return result;
}

/** "segunda-feira, 28 de setembro de 2026" */
export function formatDateLong(dateISO: string): string {
  const [y, m, d] = dateISO.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const long = format(date, "EEEE, d 'de' MMMM 'de' yyyy", { locale: ptBR });
  return long.charAt(0).toUpperCase() + long.slice(1);
}

/** "seg, 28 set" */
export function formatDateShort(dateISO: string): string {
  const [y, m, d] = dateISO.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return format(date, "EEE, d MMM", { locale: ptBR });
}

/* ──────────────────────── Utilitários de contato ─────────────────── */

/** Máscara (11) 98765-4321 */
export function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

export const EMPTY_CUSTOMER: CustomerData = {
  name: "",
  phone: "",
  address: "",
  number: "",
  neighborhood: "",
  notes: "",
};

/** Retorna erros por campo; objeto vazio = dados válidos. */
export function validateCustomer(customer: CustomerData): Partial<
  Record<keyof CustomerData, string>
> {
  const errors: Partial<Record<keyof CustomerData, string>> = {};
  if (customer.name.trim().length < 3) {
    errors.name = "Informe seu nome completo.";
  }
  if (customer.phone.replace(/\D/g, "").length < 10) {
    errors.phone = "Informe um telefone/WhatsApp válido com DDD.";
  }
  if (customer.address.trim().length < 4) {
    errors.address = "Informe o endereço do atendimento.";
  }
  if (!customer.number.trim()) {
    errors.number = "Obrigatório.";
  }
  if (!customer.neighborhood.trim()) {
    errors.neighborhood = "Informe o bairro.";
  }
  return errors;
}

/* ──────────────────────── Formatação de moeda ────────────────────── */

export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function createBookingWhatsAppUrl(
  booking: BookingData,
  estimatedTotal: number,
  protocol?: string
): string {
  const service = getServiceById(booking.serviceId);
  const duration = getDurationById(service, booking.durationId);
  const message = [
    "Olá! Gostaria de confirmar este agendamento:",
    ...(protocol ? [`Protocolo: ${protocol}`] : []),
    `Serviço: ${service?.name ?? booking.serviceId}`,
    `Duração: ${duration?.label ?? booking.durationId}`,
    `Data: ${formatDateLong(booking.dateISO)}`,
    `Horário: ${booking.timeSlotId}`,
    `Valor estimado: ${formatBRL(estimatedTotal)}`,
    `Nome: ${booking.customer.name}`,
    `Telefone: ${booking.customer.phone}`,
    `Endereço: ${booking.customer.address}, ${booking.customer.number} — ${booking.customer.neighborhood}`,
    ...(booking.customer.notes.trim()
      ? [`Observações: ${booking.customer.notes.trim()}`]
      : []),
  ].join("\n");

  return `https://wa.me/${BOOKING_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type QuoteContactType = "Cliente" | "Profissional";

export interface CustomQuoteRequest {
  name: string;
  serviceName: string;
  duration: string;
  price: number;
  contactType: QuoteContactType;
  neighborhood: string;
}

export function createCustomQuoteWhatsAppUrl({
  name,
  serviceName,
  duration,
  price,
  contactType,
  neighborhood,
}: CustomQuoteRequest): string {
  const whatsappNumber =
    contactType === "Cliente"
      ? BOOKING_WHATSAPP_NUMBER
      : PROFESSIONAL_WHATSAPP_NUMBER;
  const message = [
    "RR - Casa em Ordem agradece seu contato.",
    "Para facilitar e agilizar seu atendimento, pedimos que deixe as seguintes informações:",
    "",
    `👤 Nome: ${name}`,
    `🧹 Serviço desejado: ${serviceName}`,
    `⏱️ Duração: ${duration}`,
    `💰 Valor: ${formatBRL(price)}`,
    `👥 Você é: ${contactType}`,
    `📍 Bairro: ${neighborhood}`,
    "",
    "Em instantes, estaremos atendendo você e dando continuidade ao seu atendimento. Agradecemos pela paciência!",
  ].join("\n");

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* ───────────────────── Envio do agendamento ──────────────────────── */

export async function submitBooking(
  data: BookingData
): Promise<BookingConfirmation> {
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.error ?? "Não foi possível enviar o agendamento.");
  }

  return payload as BookingConfirmation;
}
