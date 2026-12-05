import Link from 'next/link';
import { formatINR } from '@/lib/utils';
import type { PublicPaymentReceipt } from '@/hooks/usePublicPayment';
import { SuccessCheckGraphic } from './graphics';

interface PayNowSuccessProps {
  /** Details of the completed payment; null if they were not captured. */
  receipt: PublicPaymentReceipt | null;
  /** Clears the form so another payment can be made. */
  onReset: () => void;
}

/**
 * Confirmation shown in place of the form after a verified payment.
 * Shows the amount charged and the Razorpay payment id for reference.
 */
export default function PayNowSuccess({ receipt, onReset }: PayNowSuccessProps) {
  return (
    <div
      role="status"
      className="mt-4 flex flex-col items-center rounded-2xl border border-green-100 bg-green-50/50 px-5 py-7 text-center md:mt-5"
    >
      <SuccessCheckGraphic className="h-16 w-16 md:h-20 md:w-20" />
      <h2 className="mt-3 text-xl font-bold text-blue-900 md:text-2xl">Payment Successful!</h2>
      <p className="mt-2 max-w-md text-sm text-blue-950/75 md:text-base">
        {receipt ? (
          <>
            We&apos;ve received your payment of{' '}
            <strong className="text-blue-950">{formatINR(Math.round(receipt.amount * 100))}</strong>.{' '}
          </>
        ) : (
          'Your payment has been received. '
        )}
        Our admin will process your request and allocate your enquiries shortly.
      </p>

      {receipt?.paymentId && (
        <p className="mt-4 text-sm text-slate-600">
          Payment ID:{' '}
          <span className="select-all break-all font-mono font-semibold text-blue-900">{receipt.paymentId}</span>
          <span className="mt-1 block text-xs text-slate-500">Keep this ID for your reference.</span>
        </p>
      )}

      <div className="mt-5 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <button
          type="button"
          onClick={onReset}
          className="h-11 rounded-full bg-gradient-to-r from-blue-700 to-green-500 px-7 font-semibold text-white shadow-[0_10px_24px_-10px_rgba(29,78,216,0.7)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30"
        >
          Make another payment
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-full border border-blue-200 bg-white px-7 font-semibold text-blue-900 transition hover:bg-blue-50"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
