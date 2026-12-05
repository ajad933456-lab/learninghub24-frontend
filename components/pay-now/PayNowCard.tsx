'use client';

import Link from 'next/link';
import {
  IconAlertCircle,
  IconArrowRight,
  IconCreditCard,
  IconCurrencyRupee,
  IconLoader2,
  IconMailFilled,
  IconPhoneFilled,
  IconUserFilled,
  IconX,
} from '@tabler/icons-react';
import { usePublicPayment } from '@/hooks/usePublicPayment';
import BrandLockup from './BrandLockup';
import PayNowField from './PayNowField';
import PayNowSuccess from './PayNowSuccess';
import PayNowTrustStrip from './PayNowTrustStrip';
import { SecureCardIllustration } from './graphics';

/**
 * The shareable "Make a Payment" card on `/pay-now`.
 *
 * Same flow as the header Pay Now modal, except GST is switched off: the
 * client is charged exactly the amount they enter.
 */
export default function PayNowCard() {
  const { step, loading, error, fields, setField, receipt, handleSubmit, reset } = usePublicPayment({
    includeGst: false,
  });

  return (
    <section
      aria-labelledby="pay-now-title"
      className="relative mx-auto w-full max-w-xl rounded-3xl border border-blue-100 bg-white p-4 shadow-[0_24px_60px_-20px_rgba(30,64,175,0.30)] sm:p-6 md:max-w-3xl lg:max-w-5xl lg:px-8 lg:py-5"
    >
      <CloseLink />
      <PayNowHeader />

      {step === 'success' ? (
        <PayNowSuccess receipt={receipt} onReset={reset} />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-3 sm:mt-4 md:mt-5 md:rounded-2xl md:border md:border-blue-100 md:bg-blue-50/40 md:px-6 md:py-5"
        >
          {error && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700"
            >
              <IconAlertCircle size={18} className="mt-px shrink-0" aria-hidden="true" />
              <p>{error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:gap-3.5 md:grid-cols-2 md:gap-x-8 md:gap-y-4">
            <PayNowField
              id="pay-full-name"
              label="Full Name"
              icon={IconUserFilled}
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              value={fields.fullName}
              onChange={(e) => setField('fullName', e.target.value)}
            />
            <PayNowField
              id="pay-phone"
              label="Phone"
              icon={IconPhoneFilled}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="+91 98765 43210"
              value={fields.phone}
              onChange={(e) => setField('phone', e.target.value)}
            />
            <PayNowField
              id="pay-email"
              label="Email Address"
              icon={IconMailFilled}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={fields.email}
              onChange={(e) => setField('email', e.target.value)}
            />
            <PayNowField
              id="pay-amount"
              label="Amount (₹)"
              icon={IconCurrencyRupee}
              type="number"
              min={1}
              inputMode="numeric"
              placeholder="e.g. 500"
              value={fields.amount}
              onChange={(e) => setField('amount', e.target.value)}
              aria-describedby="pay-amount-note"
              labelAside={<NoExtraChargesNote />}
            />
          </div>

          <PayNowSubmitButton loading={loading} />
        </form>
      )}

      <PayNowTrustStrip />
    </section>
  );
}

/** Round "X" in the corner; leaves the page for the home page. */
function CloseLink() {
  return (
    <Link
      href="/"
      aria-label="Close and go to the home page"
      className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-blue-900 shadow-[0_6px_20px_-6px_rgba(30,58,138,0.35)] ring-1 ring-blue-100 transition hover:bg-blue-50 sm:right-4 sm:top-4 sm:h-10 sm:w-10"
    >
      <IconX size={20} stroke={2.6} aria-hidden="true" />
    </Link>
  );
}

/**
 * Logo lockup plus the "Make a Payment" heading.
 * Phones: logo row, then card illustration beside the heading.
 * Desktop (lg+): everything on one row, split by thin dividers.
 */
function PayNowHeader() {
  return (
    <header className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-center lg:gap-6 lg:pr-12">
      {/* Right padding keeps the logo row clear of the close button on smaller screens */}
      <div className="shrink-0 pr-11 sm:pr-12 lg:pr-0">
        <BrandLockup />
      </div>
      <span className="hidden w-px self-stretch bg-blue-900/15 lg:block" aria-hidden="true" />
      <div className="flex items-center gap-3 sm:gap-4">
        <SecureCardIllustration className="w-16 shrink-0 sm:w-24 md:hidden" />
        <span className="w-0.5 self-stretch rounded-full bg-blue-900 md:hidden" aria-hidden="true" />
        <div>
          <h1 id="pay-now-title" className="text-xl font-bold leading-tight text-blue-900 sm:text-2xl lg:text-[28px]">
            Make a Payment
          </h1>
          <p className="mt-1 text-[13px] leading-snug text-blue-950/80 sm:text-sm">
            Fill in your details and the amount you&apos;d like to pay. Our admin will process your request and
            allocate your Enquiries shortly.
          </p>
        </div>
      </div>
    </header>
  );
}

/**
 * Reassures the payer that the typed amount is the full charge. Sits beside
 * the Amount label (no extra height) and describes the amount input.
 */
function NoExtraChargesNote() {
  return (
    <span id="pay-amount-note" className="text-[11px] font-semibold text-green-700 sm:text-xs">
      No GST or extra charges
    </span>
  );
}

/** Wide gradient "Pay Now" button; shows a spinner while checkout is starting. */
function PayNowSubmitButton({ loading }: { loading: boolean }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="mt-4 flex h-12 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-700 to-green-500 px-6 text-white shadow-[0_12px_26px_-12px_rgba(29,78,216,0.75)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-80 md:mx-auto md:mt-5 md:h-13 md:max-w-lg md:gap-4"
    >
      {loading ? (
        <>
          <IconLoader2 size={22} className="animate-spin" aria-hidden="true" />
          <span className="text-lg font-bold">Processing...</span>
        </>
      ) : (
        <>
          <IconCreditCard size={26} stroke={1.8} aria-hidden="true" />
          <span className="h-7 w-px bg-white/60" aria-hidden="true" />
          <span className="text-lg font-bold tracking-wide md:text-xl">Pay Now</span>
          <IconArrowRight size={24} stroke={2.4} aria-hidden="true" />
        </>
      )}
    </button>
  );
}
