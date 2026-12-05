import { cn, formatINR, getPaymentBreakdown } from '@/lib/utils';
import type { Payment } from '@/lib/types';

interface PaymentAmountProps {
  payment: Pick<Payment, 'amount' | 'baseAmount' | 'gstAmount'>;
  /** Classes for the total line, so each list can keep its own type scale. */
  totalClassName?: string;
}

/**
 * Two-line amount for payment lists: the total actually charged, then how
 * much of it was GST ("incl. ₹90 GST"), or "No GST" when none was charged.
 */
export function PaymentAmount({ payment, totalClassName }: PaymentAmountProps) {
  const { gst, total } = getPaymentBreakdown(payment);
  return (
    <>
      <p className={cn('font-semibold text-foreground', totalClassName)}>{formatINR(total)}</p>
      {gst > 0 ? (
        <p className="text-xs font-medium text-amber-600">incl. {formatINR(gst)} GST</p>
      ) : (
        <p className="text-xs font-medium text-muted-foreground">No GST</p>
      )}
    </>
  );
}
