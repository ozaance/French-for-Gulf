"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { submitBookingRequest, type BookingProgram } from "@/lib/booking";
import { ArrowIcon, CheckIcon, CloseIcon } from "./icons";
import { useSite } from "./SiteProvider";

const PROGRAMS: BookingProgram[] = ["kickstart", "twelve", "duo", "exam", "unsure"];

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

type Props = {
  program: BookingProgram;
  onProgramChange: (p: BookingProgram) => void;
  onClose: () => void;
};

export function BookingDialog({ program, onProgramChange, onClose }: Props) {
  const { content, locale } = useSite();
  const t = content.booking;
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const doneTitleRef = useRef<HTMLHeadingElement>(null);
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  // Scroll lock while open.
  useEffect(() => {
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, []);

  // Initial focus.
  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  // Move focus to the confirmation title so it is announced.
  useEffect(() => {
    if (done) doneTitleRef.current?.focus();
  }, [done]);

  // Escape closes; Tab and Shift+Tab stay inside the dialog.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.getClientRects().length > 0,
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const inside = dialogRef.current.contains(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const data = new FormData(e.currentTarget);
    setPending(true);
    try {
      await submitBookingRequest({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        program,
        preferredTimes: String(data.get("when") ?? ""),
        locale,
      });
      setDone(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="modal">
      <button className="modal-bg" type="button" tabIndex={-1} aria-label={t.backdropLabel} onClick={onClose} />
      <div ref={dialogRef} className="dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
        <button className="x" type="button" aria-label={t.closeLabel} onClick={onClose}>
          <CloseIcon />
        </button>

        {!done ? (
          <>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="dlg-title" style={{ marginTop: 12 }}>
              {t.title}
            </h2>
            <p className="lead2">{t.lead}</p>
            <form onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="f-name">{t.nameLabel}</label>
                <input
                  ref={nameRef}
                  className="input"
                  id="f-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder={t.namePlaceholder}
                />
              </div>
              <div className="field">
                <label htmlFor="f-mail">{t.emailLabel}</label>
                <input
                  className="input"
                  id="f-mail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder={t.emailPlaceholder}
                />
              </div>
              <div className="field">
                <span className="lbl" id="f-prog">
                  {t.programLabel}
                </span>
                <div className="chips" role="group" aria-labelledby="f-prog">
                  {PROGRAMS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={"chip" + (program === p ? " on" : "")}
                      aria-pressed={program === p}
                      onClick={() => onProgramChange(p)}
                    >
                      {t.programs[p]}
                    </button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label htmlFor="f-when">{t.whenLabel}</label>
                <input className="input" id="f-when" name="when" type="text" placeholder={t.whenPlaceholder} />
              </div>
              <button className="btn btn-primary" type="submit" disabled={pending}>
                {t.submit} <ArrowIcon />
              </button>
              <p className="proto">{t.protoNote}</p>
            </form>
          </>
        ) : (
          <div className="done">
            <span className="ok">
              <CheckIcon />
            </span>
            <h2 id="dlg-title" ref={doneTitleRef} tabIndex={-1}>
              {t.doneTitle}
            </h2>
            <p className="lead2">{t.doneLead}</p>
            <p className="proto" style={{ textAlign: "start" }}>
              {t.doneNote}
            </p>
            <button className="btn btn-ghost" type="button" onClick={onClose}>
              {t.doneClose}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
