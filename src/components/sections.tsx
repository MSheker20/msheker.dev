import Link from "next/link";
import { cvProjects, education, experience, orgName, languages, skills, type Entry } from "@/content/cv";
import { projects } from "@/content/projects";
import { localePath, type Locale } from "@/i18n/config";
import { site } from "@/content/site";
import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHead } from "./section-head";
import { F1Card } from "./f1-card";
import { getF1 } from "@/lib/f1";
import { BrandIcon, BrandList } from "@/components/brand-icon";
import { brandIcons } from "@/content/brand-icons";

// Shared by the one-page home (as h2 sections) and the standalone routes (as h1 pages).
type Props = { dict: Dictionary; locale: Locale; id?: string; as?: "h1" | "h2" };
const screen = "scroll-mt-4 border-t border-line py-12 md:py-24";

export async function AboutSection({ dict, locale, id, as = "h1" }: Props) {
  const f1 = await getF1();
  return (
    <section id={id} className={screen}>
      {/* heading and bio on the left; the F1 corner its last line talks about fills the right column
          from the heading down (below on phones; hidden if the data is unavailable) */}
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-start gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
        <div>
          <SectionHead label={dict.pages.about.label} title={dict.pages.about.title} as={as} />
          <div className="flex max-w-[64ch] flex-col gap-4 text-muted">
            {dict.pages.about.bio.map((p, i) => (
              <p key={i} className="m-0">
                {p}
              </p>
            ))}
          </div>
        </div>
        {f1 && <F1Card f1={f1} locale={locale} />}
      </div>
    </section>
  );
}

export function CvSection({ dict, locale, id, as = "h1" }: Props) {
  const t = dict.pages.cv;
  const sub = as === "h1" ? "h2" : "h3";
  return (
    <section id={id} className={screen}>
      <div className="wrap">
        <SectionHead label={t.label} title={t.title} as={as} />
        <a className="btn mb-10" href={`/cv/mustafa-seker-cv-${locale}.pdf`} download>
          {t.download} <span aria-hidden="true">↓</span>
        </a>
        <div className="grid gap-10 md:grid-cols-2">
          {/* standalone /cv only: on the home page the Work section right above already shows them */}
          {as === "h1" && (
            <div className="md:col-span-2">
              <Block as={sub} title={t.projects}>
                <div className="grid gap-x-10 gap-y-5 md:grid-cols-2">
                  <Projects locale={locale} />
                </div>
              </Block>
            </div>
          )}
          <Block as={sub} title={t.experience}>
            <Entries items={experience} locale={locale} present={t.present} />
          </Block>
          <Block as={sub} title={t.education}>
            <Entries items={education} locale={locale} present={t.present} />
          </Block>
          <Block as={sub} title={t.skills}>
            <p className="m-0"><BrandList labels={skills.strong} /></p>
            <p className="m-0 mt-1 text-muted"><BrandList labels={skills.comfortable} /></p>
          </Block>
          <Block as={sub} title={t.languages}>
            {languages.map((l) => (
              <p key={l.name.en} className="m-0">
                {l.name[locale]} <span className="text-muted">· {l.level[locale]}</span>
              </p>
            ))}
          </Block>
        </div>
      </div>
    </section>
  );
}

function Block({ as: Tag, title, children }: { as: "h2" | "h3"; title: string; children: React.ReactNode }) {
  return (
    <div>
      <Tag className="m-0 mb-3 border-b border-line pb-2 text-label font-normal text-muted">{title}</Tag>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

// The PDF's project list (cv.ts) with the site's own summary; the name opens the case study.
function Projects({ locale }: { locale: Locale }) {
  return cvProjects.map((cp) => {
    const p = projects.find((x) => x.name === cp.name);
    return (
      <div key={cp.name} className="min-w-0">
        <p className="m-0 font-medium">
          {p ? (
            <Link href={localePath(locale, `/work/${p.slug}`)} className="underline decoration-line underline-offset-4 transition-colors hover:decoration-ink">
              {cp.name}
            </Link>
          ) : (
            cp.name
          )}
        </p>
        <p className="m-0">{cp.role[locale]}</p>
        <p className="m-0 text-label text-muted">
          {cp.period[locale].replace(" – ", " → ")}
          {cp.link && (
            <>
              {" · "}
              <a href={`https://${cp.link}`} className="transition-colors hover:text-ink">
                {cp.link}&nbsp;<span aria-hidden="true" className="ext-arrow">↗</span>
              </a>
            </>
          )}
        </p>
        {p && <p className="m-0 text-card text-muted">{p.summary[locale]}</p>}
        <p className="m-0 mt-1 text-card text-muted"><BrandList labels={cp.stack} /></p>
      </div>
    );
  });
}

function Entries({ items, locale, present }: { items: Entry[]; locale: Locale; present: string }) {
  // when any entry in the list has a logo, the others keep its space, so every name starts on one line
  const logos = items.some((e) => e.logo);
  return items.map((e) => (
    <div key={orgName(e.org, "en")} className="flex gap-3.5">
      {/* decorative: the name sits right beside it */}
      {logos && (
        <span
          aria-hidden="true"
          className={e.logo ? "org-logo" : "org-logo org-logo-empty"}
          style={e.logo ? ({ "--logo": `url(${e.logo})` } as React.CSSProperties) : undefined}
        />
      )}
      <div className="min-w-0">
        <p className="m-0 font-medium">{orgName(e.org, locale)}</p>
        <p className="m-0">{e.role[locale]}</p>
        <p className="m-0 text-label text-muted">
          {e.start ? `${e.start} → ${e.end ?? present}` : e.end}
          {e.place && ` · ${e.place}`}
        </p>
        {e.note && <p className="m-0 text-card text-muted">{e.note[locale]}</p>}
      </div>
    </div>
  ));
}

export function ContactSection({ dict, id, as = "h1" }: Props) {
  return (
    <section id={id} className={screen}>
      <div className="wrap">
        <SectionHead label={dict.pages.contact.label} title={dict.pages.contact.title} as={as} />
        <div className="flex flex-wrap gap-2.5">
          <a className="btn" href={`mailto:${site.email}`}>
            {dict.pages.contact.email}: {site.email}
          </a>
          <a className="btn btn-ghost" href={site.links.github}>
            <BrandIcon icon={brandIcons.github} />
            GitHub <span aria-hidden="true" className="ext-arrow">↗</span>
          </a>
          <a className="btn btn-ghost" href={site.links.linkedin}>
            <BrandIcon icon={brandIcons.linkedin} />
            LinkedIn <span aria-hidden="true" className="ext-arrow">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
