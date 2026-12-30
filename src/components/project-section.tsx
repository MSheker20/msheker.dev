import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { SorlaShow } from "@/components/sorla-show";
import { AlterF1Mark, CovertGiftMark, SorlaMark } from "@/components/wordmarks";
import { projects } from "@/content/projects";
import { localScreens } from "@/content/sorla";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const project = (slug: string) => projects.find((p) => p.slug === slug)!;

/** The projects, each in its own product's look: Sorla large with its screens, the other two side by side. */
export function ProjectSection({ dict, locale, as: Heading = "h3" }: { dict: Dictionary; locale: Locale; as?: "h2" | "h3" }) {
  const t = dict.pages.work;
  const sorla = project("sorla");
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <SorlaShow screens={localScreens(locale)} label={t.screens}>
        <div className="flex flex-col items-start gap-5 px-6 pt-8 pb-7">
          <Heading className="m-0">
            <ViewTransition name="project-sorla">
              <SorlaMark className="block h-[68px] w-auto" />
            </ViewTransition>
          </Heading>
          <p className="m-0 text-[16px]">{t.sorla}</p>
          <div className="flex flex-wrap gap-2.5">
            <Link href={localePath(locale, "/work/sorla")} aria-label={`Sorla: ${t.open}`} className="btn !border-[#c73700] !bg-[#c73700] !text-white">
              {t.open} <span aria-hidden="true">→</span>
            </Link>
            <a href={sorla.links?.live} aria-label={`Sorla: ${t.live}`} className="btn btn-ghost">
              {t.live} <span aria-hidden="true" className="ext-arrow">↗</span>
            </a>
          </div>
        </div>
      </SorlaShow>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2">
        <ProductCard
          slug="alterf1"
          mark={<AlterF1Mark className="block h-9 w-auto" />}
          shot={{ src: "/work/alterf1/season-2008.png", width: 1440, height: 900 }}
          mat="bg-[#ff2e2e]"
          ground="bg-[#08090b] text-[#eceef1]"
          external={t.live}
          {...{ dict, locale, Heading }}
        />
        <ProductCard
          slug="covertgift"
          mark={<CovertGiftMark className="block h-9 w-auto" />}
          shot={{ src: "/work/covertgift/home-dark.png", width: 1440, height: 900 }}
          mat="bg-[#ffc93c]"
          ground="bg-[#2f5bff] text-white"
          external={t.demo}
          {...{ dict, locale, Heading }}
        />
      </div>
    </div>
  );
}

function ProductCard(props: {
  slug: string;
  mark: React.ReactNode;
  /** decorative crop: the summary under it says what the product does */
  shot: { src: string; width: number; height: number };
  mat: string;
  ground: string;
  external: string;
  dict: Dictionary;
  locale: Locale;
  Heading: "h2" | "h3";
}) {
  const { slug, dict, locale, Heading } = props;
  const p = project(slug);
  const href = p.links?.live ?? p.links?.demo;
  return (
    <article className="product-card">
      <div className={`product-crop ${props.mat}`}>
        <Image src={props.shot.src} alt="" width={props.shot.width} height={props.shot.height} sizes="(min-width: 1024px) 600px, 88vw" />
      </div>
      <div className={`flex flex-1 flex-col items-start gap-4 px-6 py-6.5 ${props.ground}`}>
        <Heading className="m-0">
          <ViewTransition name={`project-${slug}`}>{props.mark}</ViewTransition>
        </Heading>
        <p className="m-0">{p.summary[locale]}</p>
        <div className="mt-auto flex flex-wrap gap-x-6">
          <Link href={localePath(locale, `/work/${slug}`)} aria-label={`${p.name}: ${dict.pages.work.open}`} className="product-link">
            {dict.pages.work.open} <span aria-hidden="true">→</span>
          </Link>
          {href && (
            <a href={href} aria-label={`${p.name}: ${props.external}`} className="product-link">
              {props.external} <span aria-hidden="true" className="ext-arrow">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
