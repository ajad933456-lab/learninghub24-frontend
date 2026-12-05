/**
 * Shared client helpers for the public (guest) Razorpay payment flow.
 *
 * Used by the header "Pay Now" modal (`components/PublicPaymentModal.tsx`)
 * and the shareable `/pay-now` page, so both talk to the backend's
 * `/api/public/payments/*` endpoints in exactly the same way.
 */

declare global {
  interface Window {
    // Razorpay's checkout script exposes an untyped constructor on window.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: any;
  }
}

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:5000';

/** Values typed into the public payment form (kept as strings, like the inputs). */
export interface PublicPaymentFields {
  fullName: string;
  email: string;
  phone: string;
  /** Amount in rupees, as typed. */
  amount: string;
}

/** A blank form, used for the initial state and after a reset. */
export const EMPTY_PUBLIC_PAYMENT_FIELDS: PublicPaymentFields = {
  fullName: '',
  email: '',
  phone: '',
  amount: '',
};

/**
 * Checks the form before an order is created.
 *
 * @param fields - Current form values
 * @returns A message for the first problem found, or `null` when valid.
 */
export function validatePublicPaymentFields(fields: PublicPaymentFields): string | null {
  const parsedAmount = Number(fields.amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) return 'Please enter a valid amount.';
  if (!fields.fullName.trim()) return 'Please enter your full name.';
  if (!fields.email.trim()) return 'Please enter your email address.';
  if (!fields.phone.trim()) return 'Please enter your phone number.';
  return null;
}

/**
 * Dynamically loads the Razorpay checkout script and resolves when ready.
 * Safe to call repeatedly: the script tag is only added once.
 */
export function loadRazorpay(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window !== 'undefined' && window.Razorpay) {
      resolve();
      return;
    }
    const existing = document.getElementById('razorpay-script');
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Failed to load Razorpay')));
      return;
    }
    const script = document.createElement('script');
    script.id = 'razorpay-script';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Razorpay'));
    document.body.appendChild(script);
  });
}

/** Body for `POST /api/public/payments/create-order`. */
export interface PublicCreateOrderPayload {
  /** Amount in rupees. */
  amount: number;
  fullName: string;
  email: string;
  phone: string;
  /**
   * Omit (or true) to have the backend add 18% GST on top of `amount`.
   * Send `false` to charge exactly `amount`, as the /pay-now page does.
   */
  includeGst?: boolean;
}

/**
 * Creates a guest Razorpay order on the backend. No auth token is needed.
 *
 * @returns The parsed JSON response; the order is at `data.order`.
 * @throws Error with the backend's message when the request fails.
 */
export async function publicCreateOrder(payload: PublicCreateOrderPayload) {
  const res = await fetch(`${BASE_URL}/api/public/payments/create-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? 'Failed to create order');
  return json;
}

/** Body for `POST /api/public/payments/verify`. */
export interface PublicVerifyPaymentPayload {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

/**
 * Asks the backend to verify Razorpay's signature and mark the payment paid.
 *
 * @throws Error with the backend's message when verification fails.
 */
export async function publicVerifyPayment(payload: PublicVerifyPaymentPayload) {
  const res = await fetch(`${BASE_URL}/api/public/payments/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? 'Verification failed');
  return json;
}
