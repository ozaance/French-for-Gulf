import { notFound } from "next/navigation";
import { Approach } from "@/components/Approach";
import { CtaBand } from "@/components/CtaBand";
import { Exams } from "@/components/Exams";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Programs } from "@/components/Programs";
import { getContent } from "@/content";
import { isLocale } from "@/lib/site";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { content } = getContent(locale);

  return (
    <>
      <a className="skip" href="#main">
        {content.skip}
      </a>
      <Header />
      <main id="main">
        <Hero content={content} />
        <Programs content={content} />
        <Exams content={content} />
        <HowItWorks content={content} />
        <Approach content={content} />
        <CtaBand content={content} />
      </main>
      <Footer content={content} />
    </>
  );
}
