"use client";

import { useEffect, useRef, useState } from "react";
import { locales, localeLabels } from "@/lib/site";
import { BookButton } from "./BookButton";
import { CheckIcon, ChevronIcon, CloseIcon, GlobeIcon, MenuIcon } from "./icons";
import { Logo } from "./Logo";
import { useSite } from "./SiteProvider";

export function Header() {
  const { content, locale } = useSite();
  const t = content.nav;
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const langBtn = useRef<HTMLButtonElement>(null);

  const links = [
    { href: "#top", label: t.home, current: true },
    { href: "#programs", label: t.programs },
    { href: "#exams", label: t.exams },
    { href: "#about", label: t.about },
    { href: "#contact", label: t.contact },
  ];

  // Escape closes whichever menu is open and returns focus to its button.
  useEffect(() => {
    if (!menuOpen && !langOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (langOpen) {
        setLangOpen(false);
        langBtn.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        menuBtn.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, langOpen]);

  // The menu button only exists at ≤ 1100 px: close it when the window grows.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1101px)");
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const current = localeLabels[locale];

  return (
    <>
      <header className="nav on-dark">
        <div className="wrap nav-in">
          <Logo href="#top" label={t.logoHomeLabel} alt={t.logoAlt} preload />
          <nav className="links" aria-label={t.mainLabel}>
            {links.map((l) => (
              <a key={l.href} className={"link" + (l.current ? " on" : "")} href={l.href} aria-current={l.current ? "page" : undefined}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="nav-right">
            <div className="lang">
              <button
                ref={langBtn}
                type="button"
                className="lang-btn"
                aria-haspopup="true"
                aria-expanded={langOpen}
                aria-controls="lang-menu"
                aria-label={t.language(current.name)}
                onClick={() => {
                  setLangOpen((o) => !o);
                  setMenuOpen(false);
                }}
              >
                <GlobeIcon />
                <span>{current.code}</span>
                <ChevronIcon className="chev" />
              </button>
              <div id="lang-menu" className={"lang-menu" + (langOpen ? " open" : "")}>
                {/* Plain links (full page load), not next/link: a language switch changes
                    <html lang dir>, and a client-side switch would keep the previous
                    locale's page hidden in the DOM (duplicate ids). */}
                {locales.map((code) => (
                  <a
                    key={code}
                    href={`/${code}`}
                    className={"lang-item" + (code === locale ? " sel" : "")}
                    lang={code}
                    hrefLang={code}
                    aria-current={code === locale ? "true" : undefined}
                    onClick={() => setLangOpen(false)}
                  >
                    <span>{localeLabels[code].name}</span>
                    <CheckIcon />
                  </a>
                ))}
              </div>
            </div>
            <BookButton className="btn btn-lilac btn-sm nav-cta">{content.bookTrial}</BookButton>
            <button
              ref={menuBtn}
              type="button"
              className="menu-btn"
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => {
                setMenuOpen((o) => !o);
                setLangOpen(false);
              }}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
        <nav id="mobile-nav" className={"mnav" + (menuOpen ? " open" : "")} aria-label={t.mainLabel}>
          {links.map((l) => (
            <a key={l.href} className="mlink" href={l.href} onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <BookButton
            className="btn btn-lilac"
            onBeforeOpen={() => setMenuOpen(false)}
            returnFocusTo={() => menuBtn.current}
          >
            {content.bookTrial}
          </BookButton>
        </nav>
      </header>
      {langOpen && (
        <button type="button" className="scrim" tabIndex={-1} aria-label={t.closeLanguageMenu} onClick={() => setLangOpen(false)} />
      )}
    </>
  );
}
