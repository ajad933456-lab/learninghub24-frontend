import Image from 'next/image';

/**
 * LearningHub24 logo lockup: the emblem image, a divider, and the
 * "LEARNINGHUB24 · BRIGHT FUTURE" wordmark set as live text.
 *
 * The emblem (`/logo-mark.png`) is the top part of `/logo.jpeg` without its
 * built-in wordmark, so the text is not repeated at a tiny size.
 */
export default function BrandLockup() {
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <Image
        src="/logo-mark.png"
        alt="LearningHub24 logo"
        width={357}
        height={320}
        priority
        className="h-11 w-auto sm:h-14 lg:h-16"
      />
      <span className="w-px self-stretch bg-blue-900/20" aria-hidden="true" />
      <div>
        <p className="text-lg font-extrabold leading-none tracking-tight text-blue-800 sm:text-[22px] lg:text-2xl">
          LEARNINGHUB24
        </p>
        <p className="mt-1.5 flex items-center gap-2 text-[9px] font-bold text-green-600 sm:text-[10px]">
          <span className="h-0.5 w-4 rounded-full bg-green-600 sm:w-7" aria-hidden="true" />
          {/* Negative right margin cancels the letter-spacing after the last letter */}
          <span className="-mr-[0.3em] tracking-[0.3em]">BRIGHT FUTURE</span>
          <span className="h-0.5 w-4 rounded-full bg-green-600 sm:w-7" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}
