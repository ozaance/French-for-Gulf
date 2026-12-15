import type { Content } from "@/content";
import { programPricing } from "@/lib/pricing";
import { GuaranteeBand } from "./GuaranteeBand";
import { GuaranteePoint, ProgramCard } from "./ProgramCard";
import { SectionHead } from "./SectionHead";
import { TwelveWeekCard } from "./TwelveWeekCard";

export function Programs({ content }: { content: Content }) {
  const t = content.programs;
  const eur = content.price;
  const guarantee = <GuaranteePoint key="g" link={t.guaranteeLink} applies={t.guaranteeApplies} />;
  return (
    <section className="sec" id="programs" aria-labelledby="programs-title">
      <div className="wrap">
        <SectionHead id="programs-title" title={t.title} eyebrow={t.eyebrow} />
        <div className="progs">
          <ProgramCard
            program="kickstart"
            imageSrc="/images/photo-kickstart.ai-generated.jpg"
            imageAlt={t.kickstart.imageAlt}
            tag={t.kickstart.tag}
            name={t.kickstart.name}
            price={eur(programPricing.kickstart.price)}
            meta={t.kickstart.meta}
            points={[t.dailyChallenges]}
            promise={t.kickstart.promise}
            perLesson={t.perLesson(eur(programPricing.kickstart.perLesson))}
            bookLabel={t.kickstart.bookLabel}
          />
          <TwelveWeekCard />
          <ProgramCard
            program="duo"
            imageSrc="/images/photo-duo.ai-generated.jpg"
            imageAlt={t.duo.imageAlt}
            tag={t.duo.tag}
            name={t.duo.name}
            price={
              <>
                {eur(programPricing.duo.pricePerPerson)} <small>{t.duo.perPerson}</small>
              </>
            }
            meta={t.duo.meta}
            points={[t.duo.forTwo, t.dailyChallenges, guarantee]}
            promise={t.duo.promise}
            perLesson={t.perLesson(eur(programPricing.duo.perLesson))}
            bookLabel={t.duo.bookLabel}
          />
        </div>
        <GuaranteeBand content={content} />
      </div>
    </section>
  );
}
