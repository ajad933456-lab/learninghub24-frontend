'use client';

import { useState } from 'react';
import {
  EMPTY_PUBLIC_PAYMENT_FIELDS,
  loadRazorpay,
  publicCreateOrder,
  publicVerifyPayment,
  validatePublicPaymentFields,
  type PublicPaymentFields,
} from '@/lib/publicPayment';

/** Options for {@link usePublicPayment}. */
export interface UsePublicPaymentOptions {
  /**
   * Whether the backend should add 18% GST on top of the entered amount.
   * Defaults to true (header modal). The /pay-now page passes false so the
   * payer is charged exactly what they typed.
   */
  includeGst?: boolean;
}

/** Details of a completed payment, shown on the success screen. */
export interface PublicPaymentReceipt {
  /** Amount actually charged, in rupees. */
  amount: number;
  /** Razorpay payment id, useful as a reference for support. */
  paymentId: string;
}

/** Shape of the Razorpay checkout success callback payload. */
interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

/**
 * Form state and checkout flow for a public (guest) Razorpay payment.
 *
 * Validates the form, creates an order, opens Razorpay checkout and verifies
 * the result with the backend. Shared by the header modal and the /pay-now
 * page so both behave identically apart from the GST setting.
 *
 * @param options - See {@link UsePublicPaymentOptions}
 * @returns Form values and setters, flow state, `handleSubmit` and `reset`.
 *
 * Side effects: injects the Razorpay script on first submit and opens the
 * Razorpay checkout overlay.
 */
export function usePublicPayment({ includeGst = true }: UsePublicPaymentOptions = {}) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fields, setFields] = useState<PublicPaymentFields>(EMPTY_PUBLIC_PAYMENT_FIELDS);
  const [receipt, setReceipt] = useState<PublicPaymentReceipt | null>(null);

  /** Updates one form field. */
  function setField(name: keyof PublicPaymentFields, value: string) {
    setFields((prev) => ({ ...prev, [name]: value }));
  }

  /** Clears the form and returns to the first step. */
  function reset() {
    setStep('form');
    setError('');
    setFields(EMPTY_PUBLIC_PAYMENT_FIELDS);
    setReceipt(null);
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    const validationError = validatePublicPaymentFields(fields);
    if (validationError) {
      setError(validationError);
      return;
    }

    const parsedAmount = Number(fields.amount);
    const payer = {
      fullName: fields.fullName.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
    };

    setLoading(true);
    try {
      await loadRazorpay();

      const data = await publicCreateOrder({
        amount: parsedAmount,
        ...payer,
        // Only send the flag when opting out, so the modal's request is unchanged.
        ...(includeGst ? {} : { includeGst: false }),
      });

      const { order } = data.data ?? data;

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency ?? 'INR',
        name: 'LearningHub24',
        description: `Custom Payment - ₹${parsedAmount}`,
        order_id: order.id,
        handler: async (response: RazorpaySuccessResponse) => {
          try {
            await publicVerifyPayment({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            setReceipt({ amount: order.amount / 100, paymentId: response.razorpay_payment_id });
            setStep('success');
          } catch {
            setError('Payment verification failed. Please contact support.');
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: payer.fullName,
          email: payer.email,
          contact: payer.phone,
        },
        method: {
          upi: true,
          card: true,
          netbanking: true,
          wallet: true,
          emi: false,
        },
        theme: { color: '#10b981' },
        modal: {
          ondismiss: () => setLoading(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to create order');
      setLoading(false);
    }
  }

  return { step, loading, error, fields, setField, receipt, handleSubmit, reset };
}
