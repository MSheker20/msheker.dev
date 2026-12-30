import Link from "next/link";
import { Fragment } from "react";
import Image from "next/image";
import portrait from "@/assets/portrait.webp";
import { NameMarquee } from "@/components/name-marquee";
import { ProjectSection } from "@/components/project-section";
import { SectionHead } from "@/components/section-head";
import { AboutSection, ContactSection, CvSection } from "@/components/sections";
import { site } from "@/content/site";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { personJsonLd } from "@/i18n/seo";
import { ActivityHeatmap } from "@/components/activity-heatmap";
import { getActivity } from "@/lib/github";

// design/hero/v4.html as the home page: screen 1 hero, screen 2 work.
export default async function Home() {
  const dict = await getDictionary();
  const activity = await getActivity();
  const locale = await getLocale();
  const strong = dict.home.statementStrong.split(" ");

  const jsonLd = JSON.stringify(personJsonLd(dict.home.statementStrong.replace(/\.$/, ""))).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      {/* screen 1: fills the viewport together with the nav grid */}
      <section className="grid min-h-[calc(100svh_-_var(--header-h))] grid-rows-[1fr_auto] overflow-hidden">
        <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-7 py-[2vh] md:grid-cols-[minmax(0,1fr)_minmax(0,520px)] md:gap-12">
          <div className="enter">
            <h1 className="m-0 max-w-[24ch] text-statement font-normal">
              {/* the space sits outside each span, so lines can still break between words */}
              {strong.map((w, i) => (
                <Fragment key={i}>
                  <span className="whitespace-nowrap">{w}</span>{" "}
                </Fragment>
              ))}
              <span className="text-muted">{dict.home.statementDim}</span>
            </h1>
            <div className="mt-6 flex flex-wrap gap-2.5 [&>a]:max-sm:flex-1 [&>a]:max-sm:justify-center">
              <Link href="#work" className="btn">
                {dict.home.seeWork} <span aria-hidden="true">→</span>
              </Link>
              <Link href={localePath(locale, "/cv")} className="btn btn-ghost">
                {dict.home.getCv}
              </Link>
            </div>
          </div>
          <div className="w-full max-w-[480px] md:max-w-none">
            <div className="term" translate="no">
              <div className="term-bar">
                <i />
                <i />
                <i />
                <b className="ml-1.5 truncate font-normal">{dict.portrait.title}</b>
              </div>
              <Image
                src={portrait}
                alt={dict.portrait.label}
                priority
                placeholder="blur"
                sizes="(min-width: 768px) 520px, 100vw"
                className="block h-[min(52vh,520px)] w-full object-cover object-[center_30%] max-md:h-auto max-md:max-h-[60vh]"
              />
            </div>
          </div>
        </div>
        <NameMarquee name={site.name} />
      </section>

      {/* screen 2: the projects, each in its product's own look */}
      <section id="work" className="scroll-mt-4 border-t border-line py-12 md:py-24">
        <div className="wrap">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHead label={dict.pages.work.label} title={dict.pages.work.title} as="h2" />
            <div className="mb-9 grid w-full min-w-0 gap-3 md:w-auto md:justify-items-end">
              {activity && <ActivityHeatmap activity={activity} label={dict.home.activity.replace("{n}", String(activity.total))} />}
              <a href={site.links.github} className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-ink">
                {dict.home.allRepos.replace(/\s*↗$/, "")}&nbsp;<span aria-hidden="true" className="ext-arrow">↗</span>
              </a>
            </div>
          </div>
          <ProjectSection dict={dict} locale={locale} />
        </div>
      </section>

      {/* screens 3–5: the page keeps going as you scroll */}
      <AboutSection dict={dict} locale={locale} id="about" as="h2" />
      <CvSection dict={dict} locale={locale} id="cv" as="h2" />
      <ContactSection dict={dict} locale={locale} id="contact" as="h2" />
    </>
  );
}
