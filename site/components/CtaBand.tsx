import type { Content } from "@/content";
import { BookButton } from "./BookButton";
import { EiffelLineArt } from "./EiffelLineArt";
import { ArrowIcon } from "./icons";

export function CtaBand({ content }: { content: Content }) {
  const t = content.cta;
  return (
    <section className="cta on-dark" id="contact" aria-labelledby="cta-title">
      <EiffelLineArt />
      <div className="wrap cta-in">
        <h2 id="cta-title">
          <span className="blk">{t.titleLine1}</span> <em className="blk">{t.titleAccent}</em>
        </h2>
        <div className="cta-side">
          <p>{t.text}</p>
          <BookButton className="btn btn-lilac">
            {content.bookTrial} <ArrowIcon />
          </BookButton>
        </div>
      </div>
    </section>
  );
}
