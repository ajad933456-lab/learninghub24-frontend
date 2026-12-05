import type { InputHTMLAttributes, ReactNode } from 'react';
import type { TablerIcon } from '@tabler/icons-react';
import { cn } from '@/lib/utils';

/** Props for {@link PayNowField}; any other input attribute is passed through. */
interface PayNowFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className' | 'required'> {
  /** Input id; also links the label to the input. */
  id: string;
  label: string;
  /** Tabler icon shown before the label. */
  icon: TablerIcon;
  /**
   * Optional short note shown at the right end of the label row. It sits
   * outside the <label> so it is not read as part of the field's name; link it
   * with `aria-describedby` instead. Uses no extra height.
   */
  labelAside?: ReactNode;
}

/**
 * Required text input with an icon + label row, styled for the /pay-now card.
 * The icon sits in a white circle from `md` up, and bare on small screens.
 */
export default function PayNowField({ id, label, icon: Icon, labelAside, type, ...inputProps }: PayNowFieldProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2">
        <label htmlFor={id} className="flex items-center gap-2.5 text-sm font-bold text-blue-900 md:text-base">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center md:h-8 md:w-8 md:rounded-full md:bg-white md:shadow-[0_4px_14px_-4px_rgba(30,64,175,0.35)]">
            <Icon size={20} aria-hidden="true" />
          </span>
          <span>
            {label} <span className="text-red-500" aria-hidden="true">*</span>
          </span>
        </label>
        {labelAside && <div className="ml-auto text-right">{labelAside}</div>}
      </div>
      <input
        id={id}
        type={type}
        required
        className={cn(
          // text-base (16px) stops iOS Safari zooming in when the field is focused
          'h-11 w-full rounded-xl border border-blue-200 bg-slate-50/80 px-4 text-base text-blue-950 transition',
          'placeholder:text-slate-500 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/15',
          // Hide the number spinner so the amount box matches the others.
          type === 'number' &&
            '[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none'
        )}
        {...inputProps}
      />
    </div>
  );
}
