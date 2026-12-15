/**
 * Booking: the ONE place to connect a real booking method.
 *
 * The method (calendar link, WhatsApp, email…) has not been chosen yet.
 * Today this function sends nothing anywhere: it only resolves so the
 * dialog can show its "thank you" state. When the method is chosen,
 * replace the body of `submitBookingRequest` and keep its signature.
 */

export type BookingProgram =
  | "kickstart"
  | "twelve"
  | "duo"
  | "exam"
  | "unsure";

export type BookingRequest = {
  name: string;
  email: string;
  program: BookingProgram;
  preferredTimes: string;
  locale: string;
};

export type BookingResult = {
  /** false while no booking method is connected: nothing left the page. */
  sent: boolean;
};

export async function submitBookingRequest(
  request: BookingRequest,
): Promise<BookingResult> {
  void request; // Not sent anywhere yet, on purpose.
  return { sent: false };
}
