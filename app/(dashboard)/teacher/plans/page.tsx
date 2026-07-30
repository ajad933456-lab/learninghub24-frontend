'use client'

export const dynamic = 'force-dynamic';


import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Script from 'next/script';
import { IconCoin, IconLoader2, IconCheck } from '@tabler/icons-react';
import { PlanCard } from '@/components/ui/plan-card';
import { planApi, paymentApi, teacherApi } from '@/lib/api';
import type { Plan } from '@/lib/types';

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export default function TeacherPlansPage() {
  const router = useRouter();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState<string | null>(null);
  const [credits, setCredits] = useState<number | null>(null);
  const [successPlan, setSuccessPlan] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([planApi.list(), teacherApi.getCredits()]).then(([planRes, credRes]) => {
      const planData = planRes.data as { plans: Plan[] };
      setPlans((planData.plans ?? []).sort((a, b) => a.displayOrder - b.displayOrder));
      setCredits((credRes.data as { enquiryCreditsBalance: number }).enquiryCreditsBalance);
    }).finally(() => setLoading(false));
  }, []);

  async function handleSelectPlan(plan: Plan) {
    setError('');
    setBuying(plan._id);
    try {
      const res = await paymentApi.createOrder(plan._id);
      const { order, payment } = res.data as {
        order: { id: string; amount: number; currency: string };
        payment: { _id: string };
      };

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'LearningHub24',
        description: `${plan.name} Plan — ${plan.credits} credits`,
        order_id: order.id,
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            await paymentApi.verify({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            // Refresh credits
            const credRes = await teacherApi.getCredits();
            setCredits((credRes.data as { enquiryCreditsBalance: number }).enquiryCreditsBalance);
            setSuccessPlan(plan.name);
          } catch {
            setError('Payment verification failed. Please contact support.');
          }
        },
        prefill: {},
        theme: { color: '#10b981' },
        modal: {
          ondismiss: () => setBuying(null),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to create order');
    } finally {
      setBuying(null);
    }
  }

  return (
    <>
      {/* Load Razorpay SDK */}
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">Buy Enquiry Credits</h2>
          {credits !== null && (
            <div className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-4 py-2">
              <IconCoin size={16} className="text-primary" />
              <span className="text-sm font-semibold text-foreground">
                Current balance: <span className="text-primary">{credits}</span> credits
              </span>
            </div>
          )}
        </div>

        <p className="text-sm text-muted-foreground">
          Each credit unlocks one student&apos;s full contact information. Credits never expire.
        </p>

        {/* Success message */}
        {successPlan && (
          <div className="rounded-xl border border-green-200 bg-green-50 p-4 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
              <IconCheck size={16} className="text-green-700" />
            </div>
            <div>
              <p className="text-sm font-semibold text-green-800">Payment Successful!</p>
              <p className="text-sm text-green-700">
                {successPlan} plan credits have been added to your account.
              </p>
            </div>
          </div>
        )}

        {error && (
          <p className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-xl px-4 py-3">
            {error}
          </p>
        )}

        {loading ? (
          <div className="flex justify-center py-16">
            <IconLoader2 className="animate-spin text-primary" size={28} />
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan, i) => (
              <PlanCard
                key={plan._id}
                plan={plan}
                highlighted={plan.name === 'Gold'}
                loading={buying === plan._id}
                onSelect={handleSelectPlan}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
