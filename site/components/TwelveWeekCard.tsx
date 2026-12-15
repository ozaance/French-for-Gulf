"use client";

import { useState } from "react";
import { programPricing } from "@/lib/pricing";
import { GuaranteePoint, ProgramCard } from "./ProgramCard";
import { useSite } from "./SiteProvider";

/** The recommended card, with its "Pay in full / 2 payments" toggle (display only, no checkout). */
export function TwelveWeekCard() {
  const { content } = useSite();
  const t = content.programs.twelve;
  const pr = programPricing.twelve;
  const eur = content.price;
  const [split, setSplit] = useState(false);

  const price = split ? `${pr.installments.count} × ${eur(pr.installments.amount)}` : eur(pr.price);
  const sub = split ? t.splitSub(eur(pr.price)) : t.fullSub;

  return (
    <ProgramCard
      program="twelve"
      recommended
      imageSrc="/images/photo-12week.ai-generated.jpg"
      imageAlt={t.imageAlt}
      tag={t.tag}
      name={t.name}
      price={
        <>
          {price} <small>{sub}</small>
        </>
      }
      afterPrice={
        <div className="seg" role="group" aria-label={t.paymentLabel}>
          <button type="button" className={split ? "" : "on"} aria-pressed={!split} onClick={() => setSplit(false)}>
            {t.payFull}
          </button>
          <button type="button" className={split ? "on" : ""} aria-pressed={split} onClick={() => setSplit(true)}>
            {t.paySplit}
          </button>
        </div>
      }
      meta={t.meta}
      points={[
        content.programs.dailyChallenges,
        <GuaranteePoint key="g" link={content.programs.guaranteeLink} applies={content.programs.guaranteeApplies} />,
      ]}
      promise={t.promise}
      perLesson={content.programs.perLesson(eur(pr.perLesson))}
      bookLabel={t.bookLabel}
    />
  );
}
