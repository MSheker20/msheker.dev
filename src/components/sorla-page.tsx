import { Archivo } from "next/font/google";
import Link from "next/link";
import { ViewTransition } from "react";
import { BrandList } from "@/components/brand-icon";
import { SorlaQuiz } from "@/components/sorla-quiz";
import { SorlaShow } from "@/components/sorla-show";
import { SorlaMark } from "@/components/wordmarks";
import type { Project } from "@/content/projects";
import { localScreens, sorla, sorlaFeatures, sorlaQuiz } from "@/content/sorla";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

// Sorla's own typeface (its docs/DESIGN.md §3.2); only this page loads it.
const archivo = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-archivo" });

/** /work/sorla wears Sorla's look: paper, ink, hard shadows, and a playable quiz (globals.css → Sorla). */
export function SorlaPage({ dict, locale, project }: { dict: Dictionary; locale: Locale; project: Project }) {
  const t = dict.pages.sorla;
  const c = dict.pages.case;
  const questions = sorlaQuiz.map((q) => ({ text: q.text[locale], options: q.options[locale], correct: q.correct, why: q.why[locale] }));
  return (
    <article className={`sorla-page wrap pt-[4vh] pb-24 ${archivo.variable}`}>
      <Link href={localePath(locale, "/work")} className="mb-6 inline-flex min-h-11 items-center gap-2 font-mono text-label text-muted transition-colors hover:text-ink">
        <span aria-hidden="true">←</span> {c.back}
      </Link>

      <header className="enter flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div className="flex-[1_1_560px]">
          <ViewTransition name="project-sorla">
            <SorlaMark className="block h-14 w-auto" />
          </ViewTransition>
          <h1 className="sorla-title mt-7">{t.title}</h1>
        </div>
        <p className="m-0 flex-[0_1_380px] text-[18px] leading-normal">{t.intro}</p>
      </header>

      <SorlaQuiz questions={questions} labels={t} />

      <section className="mt-22">
        <h2 className="sorla-heading">{t.screens}</h2>
        <SorlaShow screens={localScreens(locale)} label={dict.pages.work.screens} stamp />
      </section>

      <section className="mt-22">
        <h2 className="sorla-heading">{t.features}</h2>
        <ul className="m-0 grid list-none gap-x-12 gap-y-10 p-0 md:grid-cols-2">
          {sorlaFeatures.map((f) => (
            <li key={f.title.en} className="border-t-2 border-ink pt-4.5">
              <h3 className="m-0 text-[22px] leading-[1.2] font-extrabold">{f.title[locale]}</h3>
              <p className="mt-2.5 mb-0 max-w-[54ch] text-[17px] leading-normal text-muted">{f.body[locale]}</p>
            </li>
          ))}
        </ul>
      </section>

      <dl className="mt-18 mb-0 grid gap-x-6 gap-y-4 border-t-2 border-ink pt-5 text-[16px] md:grid-cols-[1fr_1fr_2fr]">
        {[
          { term: c.role, value: sorla.role[locale] },
          { term: c.period, value: sorla.period[locale] },
          { term: c.stack, value: <BrandList labels={sorla.stack} /> },
        ].map((x) => (
          <div key={x.term}>
            <dt className="text-[14px] text-muted">{x.term}</dt>
            <dd className="m-0">{x.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-wrap gap-3.5">
        <a className="stamp-btn stamp-btn-accent" href={project.links?.live}>
          {c.live}
        </a>
        <a className="stamp-btn" href={project.links?.repo}>
          {c.repo}
        </a>
      </div>
    </article>
  );
}
