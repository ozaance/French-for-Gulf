import type { Content } from "@/content";
import type { ExamId } from "@/lib/pricing";
import { ExamCard } from "./ExamCard";
import { SectionHead } from "./SectionHead";

const EXAMS: ExamId[] = ["delf", "dalf", "tcf"];

export function Exams({ content }: { content: Content }) {
  const t = content.exams;
  return (
    <section className="sec" id="exams" aria-labelledby="exams-title">
      <div className="wrap">
        <SectionHead id="exams-title" title={t.title} eyebrow={t.eyebrow} />
        <div className="exams">
          {EXAMS.map((id) => (
            <ExamCard key={id} exam={id} />
          ))}
        </div>
        <p className="foot-note">{t.footnote}</p>
      </div>
    </section>
  );
}
