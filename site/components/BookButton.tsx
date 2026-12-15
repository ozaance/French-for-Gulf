"use client";

import type { BookingProgram } from "@/lib/booking";
import { useSite } from "./SiteProvider";

type Props = {
  className: string;
  program?: BookingProgram;
  children: React.ReactNode;
  "aria-label"?: string;
  /** Runs before the dialog opens (e.g. to close the mobile menu). */
  onBeforeOpen?: () => void;
  returnFocusTo?: () => HTMLElement | null;
};

/** Any button that opens the booking dialog. */
export function BookButton({ className, program, children, onBeforeOpen, returnFocusTo, ...rest }: Props) {
  const { openBooking } = useSite();
  return (
    <button
      type="button"
      className={className}
      aria-label={rest["aria-label"]}
      aria-haspopup="dialog"
      onClick={() => {
        onBeforeOpen?.();
        openBooking(program, returnFocusTo?.());
      }}
    >
      {children}
    </button>
  );
}
