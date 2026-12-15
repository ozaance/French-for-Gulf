"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { getContent, type Content } from "@/content";
import type { BookingProgram } from "@/lib/booking";
import type { Locale } from "@/lib/site";
import { BookingDialog } from "./BookingDialog";

type SiteContextValue = {
  locale: Locale;
  content: Content;
  /**
   * Opens the booking dialog. `program` preselects a chip (otherwise the last
   * choice is kept). `returnFocusTo` overrides the element that gets focus back
   * on close (default: the element that was focused when the dialog opened).
   */
  openBooking: (program?: BookingProgram, returnFocusTo?: HTMLElement | null) => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite(): SiteContextValue {
  const value = useContext(SiteContext);
  if (!value) throw new Error("useSite must be used inside <SiteProvider>");
  return value;
}

export function SiteProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const { content } = getContent(locale);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [program, setProgram] = useState<BookingProgram>("twelve");
  const returnFocus = useRef<HTMLElement | null>(null);

  const openBooking = useCallback((p?: BookingProgram, returnFocusTo?: HTMLElement | null) => {
    returnFocus.current =
      returnFocusTo ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    if (p) setProgram(p);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
    const target = returnFocus.current;
    returnFocus.current = null;
    // Give focus back once the dialog has left the DOM.
    requestAnimationFrame(() => {
      if (target && target.isConnected && target.getClientRects().length > 0) target.focus();
    });
  }, []);

  return (
    <SiteContext.Provider value={{ locale, content, openBooking }}>
      {/* While the dialog is open, the page behind it is inert (not focusable, hidden from assistive tech). */}
      <div style={{ display: "contents" }} inert={bookingOpen}>
        {children}
      </div>
      {bookingOpen && (
        <BookingDialog program={program} onProgramChange={setProgram} onClose={closeBooking} />
      )}
    </SiteContext.Provider>
  );
}
