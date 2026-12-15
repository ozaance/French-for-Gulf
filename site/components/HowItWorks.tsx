import { Fragment } from "react";
import type { Content } from "@/content";
import { StepArrowIcon, VideoIcon } from "./icons";
import { SectionHead } from "./SectionHead";

export function HowItWorks({ content }: { content: Content }) {
  const t = content.how;
  return (
    <section className="sec" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <SectionHead id="how-title" title={t.title} eyebrow={t.eyebrow} />
        <div className="steps">
          {t.steps.map((step, i) => (
            <Fragment key={step.title}>
              {i > 0 && (
                <StepArrowIcon />
              )}
              <div className="step">
                <span className="step-n" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
        <p className="how-note">
          <VideoIcon />
          {t.note}
        </p>
      </div>
    </section>
  );
}
