import { formatNaira } from "@/data/blueprint";
import { getAvailableResources } from "@/data/resources";

export interface PayableLineItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  amount: number;
  amountFormatted: string;
  category: string;
}

/**
 * Online checkout via Flutterwave v4 is strictly for digital resources and
 * products listed as `status: "available"` in `data/resources.ts`.
 *
 * The Nigerian Business Growth Blueprint and individual development services
 * are contract-based and invoiced after a signed client agreement.
 */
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

export function getPayableResources(): PayableLineItem[] {
  return getAvailableResources().map((resource) => ({
    id: resource.id,
    slug: resource.slug,
    title: resource.title,
    subtitle: `${resource.category} · ${resource.format}`,
    amount: resource.price,
    amountFormatted: formatNaira(resource.price),
    category: resource.category,
  }));
}

/**
 * Authoritative server-side resolver: turns requested resource IDs or slugs
 * into verified NGN line items so amounts can never be tampered with from the browser.
 */
export function resolvePayableItems(itemIds: string[]): {
  items: PayableLineItem[];
  totalAmount: number;
  totalFormatted: string;
} {
  const available = getPayableResources();
  const uniqueIds = Array.from(
    new Set(itemIds.map((id) => id.trim()).filter(Boolean))
  );
  const items: PayableLineItem[] = [];

  for (const rawId of uniqueIds) {
    const slug = rawId.startsWith("resource:")
      ? rawId.slice("resource:".length)
      : rawId;
    const match = available.find(
      (item) => item.id === rawId || item.slug === slug
    );
    if (match) {
      items.push(match);
    }
  }

  const totalAmount = items.reduce((sum, item) => sum + item.amount, 0);

  return {
    items,
    totalAmount,
    totalFormatted: formatNaira(totalAmount),
  };
}
