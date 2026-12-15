import Image from "next/image";
import type { BookingProgram } from "@/lib/booking";
import { BookButton } from "./BookButton";
import { ArrowIcon, CheckIcon } from "./icons";

type Props = {
  program: BookingProgram;
  recommended?: boolean;
  imageSrc: string;
  imageAlt: string;
  tag: string;
  name: string;
  price: React.ReactNode;
  /** Rendered right under the price (payment toggle of the 12-week card). */
  afterPrice?: React.ReactNode;
  meta: string;
  points: React.ReactNode[];
  promise: string;
  perLesson: string;
  bookLabel: string;
};

/** Shared markup of the three program cards (no state: usable from server and client components). */
export function ProgramCard(p: Props) {
  return (
    <article className={"prog" + (p.recommended ? " rec on-dark" : "")}>
      <div className="prog-img">
        {/* data-provisional="ai-generated": AI-generated photo strip, replace before launch. */}
        <Image
          src={p.imageSrc}
          alt={p.imageAlt}
          fill
          // object-fit: cover crops by height, so the strip shows ~400 px of the photo's width.
          sizes="400px"
          data-provisional="ai-generated"
        />
      </div>
      <div className="prog-body">
        <span className="tag">{p.tag}</span>
        <h3 className="prog-name">{p.name}</h3>
        <p className="prog-price">{p.price}</p>
        {p.afterPrice}
        <p className="prog-meta">{p.meta}</p>
        <ul className="pts">
          {p.points.map((point, i) => (
            <li key={i}>
              <CheckIcon />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className="prog-promise">{p.promise}</p>
        <div className="prog-foot">
          <span>{p.perLesson}</span>
          <BookButton className="prog-go" program={p.program} aria-label={p.bookLabel}>
            <ArrowIcon />
          </BookButton>
        </div>
      </div>
    </article>
  );
}

export function GuaranteePoint({ link, applies }: { link: string; applies: string }) {
  return (
    <>
      <a href="#guarantee" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>
        {link}
      </a>{" "}
      {applies}
    </>
  );
}
