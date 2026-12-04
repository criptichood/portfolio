import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { FAQ } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Capabilities } from "@/components/sections/capabilities";
import { Work } from "@/components/sections/work";
import { TechStack } from "@/components/sections/tech-stack";
import { GitHubShowcase } from "@/components/sections/github-showcase";
import { Roles } from "@/components/sections/roles";
import { getDictionary } from "@/lib/dictionaries";
import { DEFAULT_LOCALE, LOCALES, OG_IMAGE, localeUrl } from "@/lib/site";

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  const dictionary = await getDictionary(lang);
  const canonical = localeUrl(lang, "/portfolio");
  const languageAlternates = Object.fromEntries([
    ["x-default", localeUrl(DEFAULT_LOCALE, "/portfolio")],
    ...LOCALES.map((locale) => [locale, localeUrl(locale, "/portfolio")]),
  ]);

  return {
    title: "Portfolio",
    description: dictionary.metadata.description,
    alternates: {
      canonical,
      languages: languageAlternates,
    },
    openGraph: {
      type: "website",
      url: canonical,
      title: `Portfolio | criptichood`,
      description: dictionary.metadata.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `Portfolio | criptichood`,
      description: dictionary.metadata.description,
      images: [OG_IMAGE.url],
    },
  };
}

export default async function PortfolioPage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  const dictionary = await getDictionary(lang);

  return (
    <>
      <Hero dictionary={dictionary.hero} lang={lang} />
      <About dictionary={dictionary.about} />
      <Roles dictionary={dictionary.roles} />
      <Capabilities dictionary={dictionary.capabilities} />
      <Work dictionary={dictionary.work} lang={lang} />
      <GitHubShowcase dictionary={dictionary.github} />
      <TechStack dictionary={dictionary.techStack} />
      <FAQ dictionary={dictionary.faq} />
      <Contact dictionary={dictionary.contact} />
    </>
  );
}
