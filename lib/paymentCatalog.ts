import {
  BLUEPRINT,
  formatNaira,
  getAllServices,
  getServiceBySlug,
} from "@/data/blueprint";

export interface PayableLineItem {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  amountFormatted: string;
  category: "blueprint" | "service";
}

export const BLUEPRINT_PAYMENT_OPTIONS: PayableLineItem[] = [
  {
    id: "blueprint-instalment-1",
    title: `${BLUEPRINT.name} — Instalment 1 (70%)`,
    subtitle: "Day 1 kickoff payment (assessment, baseline & Week 1 website)",
    amount: BLUEPRINT.paymentSchedule[0].amount,
    amountFormatted: BLUEPRINT.paymentSchedule[0].amountFormatted,
    category: "blueprint",
  },
  {
    id: "blueprint-instalment-2",
    title: `${BLUEPRINT.name} — Instalment 2 (30%)`,
    subtitle: "Month 3 milestone payment",
    amount: BLUEPRINT.paymentSchedule[1].amount,
    amountFormatted: BLUEPRINT.paymentSchedule[1].amountFormatted,
    category: "blueprint",
  },
  {
    id: "blueprint-full",
    title: `${BLUEPRINT.name} — Full Programme Fee`,
    subtitle: "Complete 6-month programme fee paid upfront (excludes direct ad spend)",
    amount: BLUEPRINT.package.programmeFee,
    amountFormatted: BLUEPRINT.package.programmeFeeFormatted,
    category: "blueprint",
  },
];

export const NIGERIAN_USSD_BANKS = [
  { code: "058", name: "GTBank" },
  { code: "044", name: "Access Bank" },
  { code: "057", name: "Zenith Bank" },
  { code: "011", name: "First Bank" },
  { code: "033", name: "UBA" },
  { code: "070", name: "Fidelity Bank" },
  { code: "232", name: "Sterling Bank" },
  { code: "035", name: "Wema Bank" },
] as const;

export function getPayableServices(): PayableLineItem[] {
  return getAllServices()
    .filter((service) => !service.isFreeInAssessment)
    .map((service) => ({
      id: `service:${service.slug}`,
      title: service.name,
      subtitle: `Pillar ${service.pillarNumber} · ${service.includes}`,
      amount: service.standaloneValue,
      amountFormatted: service.standaloneValueFormatted,
      category: "service",
    }));
}

/**
 * Authoritative server-side resolver: turns requested item IDs or service slugs
 * into verified NGN line items so amounts can never be tampered with from the browser.
 */
export function resolvePayableItems(itemIds: string[]): {
  items: PayableLineItem[];
  totalAmount: number;
  totalFormatted: string;
} {
  const uniqueIds = Array.from(new Set(itemIds.map((id) => id.trim()).filter(Boolean)));
  const items: PayableLineItem[] = [];

  for (const rawId of uniqueIds) {
    const blueprintMatch = BLUEPRINT_PAYMENT_OPTIONS.find(
      (opt) => opt.id === rawId
    );
    if (blueprintMatch) {
      items.push(blueprintMatch);
      continue;
    }

    const slug = rawId.startsWith("service:")
      ? rawId.slice("service:".length)
      : rawId;
    const service = getServiceBySlug(slug);
    if (service && !service.isFreeInAssessment) {
      items.push({
        id: `service:${service.slug}`,
        title: service.name,
        subtitle: `Pillar ${service.pillarNumber} · ${service.includes}`,
        amount: service.standaloneValue,
        amountFormatted: service.standaloneValueFormatted,
        category: "service",
      });
    }
  }

  const totalAmount = items.reduce((sum, item) => sum + item.amount, 0);

  return {
    items,
    totalAmount,
    totalFormatted: formatNaira(totalAmount),
  };
}
