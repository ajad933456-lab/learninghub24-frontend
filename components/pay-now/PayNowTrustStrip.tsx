import type { ReactNode } from 'react';
import { IconHeadset } from '@tabler/icons-react';
import { BoltGraphic, ShieldLockGraphic } from './graphics';

interface TrustItem {
  icon: ReactNode;
  title: string;
  subtitle: string;
}

const ICON_CLASS = 'h-7 w-7 shrink-0 sm:h-9 sm:w-9';

const TRUST_ITEMS: TrustItem[] = [
  { icon: <ShieldLockGraphic className={ICON_CLASS} />, title: 'Secure Payment', subtitle: 'Your data is safe with us' },
  { icon: <BoltGraphic className={ICON_CLASS} />, title: 'Instant Processing', subtitle: 'Get quick confirmation' },
  {
    icon: <IconHeadset className={`${ICON_CLASS} text-blue-600`} stroke={1.8} aria-hidden="true" />,
    title: '24x7 Support',
    subtitle: "We're here to help",
  },
];

/**
 * Row of three reassurance badges under the payment form.
 * Items stack icon-over-text on phones and sit icon-beside-text from `sm` up.
 */
export default function PayNowTrustStrip() {
  return (
    <ul className="mt-3 grid grid-cols-3 sm:mt-4 divide-x divide-blue-200 md:rounded-2xl md:border md:border-blue-100 md:bg-blue-50/40 md:px-4 md:py-2.5">
      {TRUST_ITEMS.map((item) => (
        <li
          key={item.title}
          className="flex flex-col items-center gap-1 px-2 text-center sm:flex-row sm:justify-center sm:gap-2.5 sm:px-4 sm:text-left"
        >
          {item.icon}
          <div>
            <p className="text-[11px] font-bold text-blue-950 sm:text-sm">{item.title}</p>
            <p className="text-[10px] leading-snug text-blue-950/70 sm:text-xs">{item.subtitle}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
