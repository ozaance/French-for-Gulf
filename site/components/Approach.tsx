import Image from "next/image";
import type { Content } from "@/content";
import { BookIcon, CalendarCheckIcon, PersonIcon, TargetIcon } from "./icons";

export function Approach({ content }: { content: Content }) {
  const t = content.approach;
  const pillars = [
    { icon: <PersonIcon />, ...t.pillars.private },
    { icon: <CalendarCheckIcon />, ...t.pillars.daily },
    { icon: <TargetIcon />, ...t.pillars.goal },
    { icon: <BookIcon />, ...t.pillars.beyond },
  ];
  return (
    <section className="sec" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="appr">
          <div className="appr-img">
            {/* data-provisional="ai-generated": AI-generated photo (Higgsfield), replace before launch. */}
            <Image
              src="/images/photo-approach.ai-generated.jpg"
              alt={t.imageAlt}
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
              data-provisional="ai-generated"
            />
          </div>
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="about-title">{t.title}</h2>
            <p className="lead">{t.lead}</p>
            <ul className="pillars">
              {pillars.map((p) => (
                <li key={p.title} className="pillar">
                  <i>{p.icon}</i>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
