import type { Metadata } from 'next';
import PayNowCard from '@/components/pay-now/PayNowCard';

export const metadata: Metadata = {
  title: 'Make a Payment – LearningHub24',
  description:
    'Pay LearningHub24 securely online. Enter your details and the amount: you pay exactly what you enter, with no GST or extra charges added.',
};

/**
 * Public, shareable payment page (`/pay-now`).
 *
 * Works like the header "Pay Now" modal but has its own URL that can be sent
 * to clients, and charges exactly the entered amount (no GST). No login needed.
 */
export default function PayNowPage() {
  return (
    // Fills the screen below the 57px sticky header and centres the card, so on
    // laptop/desktop screens the whole form is visible without scrolling.
    <main className="flex min-h-[calc(100svh-57px)] flex-1 flex-col justify-center bg-gradient-to-br from-blue-50 via-white to-emerald-50 px-4 py-3 sm:px-6 sm:py-6">
      <PayNowCard />
    </main>
  );
}
