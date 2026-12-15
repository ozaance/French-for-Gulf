"use client";

import { useId, useState } from "react";
import { type ExamId, examPricing } from "@/lib/pricing";
import { ChevronIcon } from "./icons";
import { LaurelBadge } from "./LaurelBadge";
import { useSite } from "./SiteProvider";

/** One exam card. Its "Packs of 10 sessions" disclosure opens independently of the others. */
export function ExamCard({ exam }: { exam: ExamId }) {
  const { content } = useSite();
  const t = content.exams;
  const eur = content.price;
  const item = t.items[exam];
  const price = examPricing[exam];
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article className="exam">
      <div className="exam-top">
        <div className="exam-badge">
          <LaurelBadge />
          <span style={{ whiteSpace: "pre-line", textAlign: "center", lineHeight: 1.02 }}>{item.name}</span>
        </div>
        <dl className="exam-prices">
          <div className="px">
            <dt>{t.p30}</dt>
            <dd>
              <span className="pv">{eur(price.p30)}</span>
            </dd>
          </div>
          <div className="px">
            <dt>{t.p60}</dt>
            <dd>
              <span className="pv">{eur(price.p60)}</span>
            </dd>
          </div>
        </dl>
      </div>
      <p className="exam-sub">{item.sub}</p>
      <button
        type="button"
        className="exam-btn"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{t.packsToggle}</span>
        <ChevronIcon />
      </button>
      <div id={panelId} className={"exam-more" + (open ? " open" : "")} inert={!open}>
        <div>
          <div className="inner">
            <div className="px">
              <span className="lbl">{t.pack30}</span>
              <span className="pv">{eur(price.pack30)}</span>
            </div>
            <div className="px">
              <span className="lbl">{t.pack60}</span>
              <span className="pv">{eur(price.pack60)}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
