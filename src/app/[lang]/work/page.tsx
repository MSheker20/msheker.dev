import type { Metadata } from "next";
import { ProjectSection } from "@/components/project-section";
import { SectionHead } from "@/components/section-head";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/seo";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.nav.work, alternates: alternates(await getLocale(), "/work") };
}

export default async function WorkPage() {
  const dict = await getDictionary();
  const locale = await getLocale();
  return (
    <section className="wrap py-[10vh]">
      <SectionHead label={dict.pages.work.label} title={dict.pages.work.title} />
      <ProjectSection dict={dict} locale={locale} as="h2" />
    </section>
  );
}
