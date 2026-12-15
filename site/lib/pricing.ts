/**
 * Every price on the home page lives here (euros, whole numbers).
 * The wording around the prices lives in content/en.ts.
 * No trial-lesson price on purpose: it has not been set by the client.
 */

export type ProgramId = "kickstart" | "twelve" | "duo";

export const programPricing = {
  kickstart: { price: 290, perLesson: 73 },
  twelve: { price: 790, installments: { count: 2, amount: 395 }, perLesson: 66 },
  duo: { pricePerPerson: 590, perLesson: 49 },
} as const;

export type ExamId = "delf" | "dalf" | "tcf";

export type ExamPricing = {
  /** One 30-minute session */
  p30: number;
  /** One 1-hour session */
  p60: number;
  /** Pack of 10 × 30 minutes */
  pack30: number;
  /** Pack of 10 × 1 hour */
  pack60: number;
};

export const examPricing: Record<ExamId, ExamPricing> = {
  delf: { p30: 56, p60: 97, pack30: 505, pack60: 875 },
  dalf: { p30: 64, p60: 110, pack30: 575, pack60: 990 },
  tcf: { p30: 64, p60: 110, pack30: 575, pack60: 990 },
};

// How an amount is written depends on the language: see `price` in content/*.ts.
