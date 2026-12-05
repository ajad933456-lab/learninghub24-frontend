import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function timeAgo(date: string | Date): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (isNaN(seconds) || seconds < 0) return 'just now';
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  const years = Math.floor(days / 365);
  return `${years}y ago`;
}

/** GST rate — 18% */
export const GST_RATE = 0.18;

/**
 * Returns the GST amount in paise for a given base amount in paise.
 * e.g. gstAmount(10000) → 1800  (₹100 base → ₹18 GST)
 */
export function gstAmount(baseInPaise: number): number {
  return Math.round(baseInPaise * GST_RATE);
}

/**
 * Converts paise to a formatted ₹ string.
 * e.g. formatINR(10000) → "₹100"
 */
export function formatINR(paise: number): string {
  return `₹${Math.round(paise / 100).toLocaleString('en-IN')}`;
}

/** Base / GST / total split of a stored payment, all in paise. */
export interface PaymentBreakdown {
  /** Amount before GST. */
  base: number;
  /** GST charged; 0 when none was charged. */
  gst: number;
  /** What the payer was actually charged (the stored `amount`). */
  total: number;
}

/**
 * Splits a stored payment into base, GST and total for display.
 *
 * Use this for payments that already happened. (To preview GST on a price
 * before paying, use {@link gstAmount} instead.) The stored `amount` is always
 * the full charge, GST included, so GST must never be added on top of it.
 *
 * - Records since GST was introduced (Aug 2026) store `baseAmount` and
 *   `gstAmount`; those values are used as-is.
 * - Older records have neither field and were charged no GST.
 * - /pay-now page payments store `gstAmount: 0`.
 *
 * @param payment - Any object with the stored paise fields of a Payment
 * @returns The breakdown in paise.
 */
export function getPaymentBreakdown(payment: {
  amount: number;
  baseAmount?: number;
  gstAmount?: number;
}): PaymentBreakdown {
  const total = payment.amount;
  const gst = typeof payment.gstAmount === 'number' ? payment.gstAmount : 0;
  const base = typeof payment.baseAmount === 'number' ? payment.baseAmount : total - gst;
  return { base, gst, total };
}

/**
 * The phone number the payer typed in, if any.
 *
 * Guest payments (/pay-now page, and the former header modal) store it as `customDetails.phone`;
 * teachers' custom payments store it as `customDetails.number`.
 *
 * @param payment - Any object with a Payment's optional `customDetails`
 * @returns The phone number, or undefined when none was stored.
 */
export function getPayerPhone(payment: { customDetails?: { phone?: string; number?: string } }): string | undefined {
  return payment.customDetails?.phone || payment.customDetails?.number || undefined;
}
