import Image from "next/image";
import type { CSSProperties } from "react";
import type { Content } from "@/content";
import { BookButton } from "./BookButton";
import { ArrowIcon, VideoIcon } from "./icons";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

export function Hero({ content }: { content: Content }) {
  const t = content.hero;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media">
        {/* data-provisional="ai-generated": AI-generated photo (Higgsfield), replace before launch. */}
        <Image
          src="/images/photo-hero.ai-generated.jpg"
          alt={t.imageAlt}
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 900px) 100vw, 60vw"
          data-provisional="ai-generated"
        />
      </div>
      <div className="wrap">
        <div className="hero-copy">
          <p className="eyebrow rise" style={delay(".1s")}>
            {t.eyebrow}
          </p>
          <h1 id="hero-title" className="rise" style={delay(".2s")}>
            <span className="blk">{t.titleLine1}</span> <em className="blk">{t.titleAccent}</em>
          </h1>
          <p className="lead rise" style={delay(".35s")}>
            {t.lead}
          </p>
          <div className="hero-actions rise" style={delay(".5s")}>
            <BookButton className="btn btn-primary">
              {content.bookTrial} <ArrowIcon />
            </BookButton>
            <a className="btn btn-ghost" href="#programs">
              {t.viewPrograms}
            </a>
          </div>
          <p className="hero-note rise" style={delay(".65s")}>
            <VideoIcon />
            {t.note}
          </p>
        </div>
      </div>
    </section>
  );
}
