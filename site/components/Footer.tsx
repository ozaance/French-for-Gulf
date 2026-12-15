import type { Content } from "@/content";
import { site } from "@/lib/site";
import { InstagramIcon } from "./icons";
import { Logo } from "./Logo";

export function Footer({ content }: { content: Content }) {
  const t = content.nav;
  return (
    <footer className="foot on-dark">
      <div className="wrap foot-in">
        <Logo href="#top" label={t.logoTopLabel} alt={t.logoAlt} />
        <nav className="foot-nav" aria-label={t.footerLabel}>
          <a href="#top">{t.home}</a>
          <a href="#programs">{t.programs}</a>
          <a href="#exams">{t.exams}</a>
          <a href="#about">{t.about}</a>
          <a href="#contact">{t.contact}</a>
        </nav>
        {/* Shown only once an Instagram URL is set in lib/site.ts. */}
        {site.instagramUrl ? (
          <a className="ig" href={site.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={content.footer.instagramLabel}>
            <InstagramIcon />
          </a>
        ) : null}
        <p className="copy">{content.footer.copyright}</p>
      </div>
    </footer>
  );
}
