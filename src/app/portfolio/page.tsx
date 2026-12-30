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
import { OG_IMAGE, SITE_URL, siteUrl } from "@/lib/site";
import { JsonLd } from "@/components/common/json-ld";

const dictionary = getDictionary();
const canonical = siteUrl("/portfolio");
const pageTitle = "Portfolio | Emmanuel Galadima, Software Engineer";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: dictionary.metadata.description,
  alternates: {
    canonical,
  },
  openGraph: {
    type: "website",
    url: canonical,
    title: pageTitle,
    description: dictionary.metadata.description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: dictionary.metadata.description,
    images: [OG_IMAGE.url],
  },
};

export default async function PortfolioPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${canonical}#profile`,
    url: canonical,
    name: pageTitle,
    mainEntity: { "@id": `${SITE_URL}/#person` },
  };

  const openSourceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Open source repositories",
    itemListElement: dictionary.github.repos.map((repo, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareSourceCode",
        name: repo.name,
        description: repo.description,
        codeRepository: repo.url,
        keywords: repo.topics?.join(", "),
      },
    })),
  };

  return (
    <>
      <JsonLd data={profileSchema} />
      <JsonLd data={openSourceSchema} />
      <Hero dictionary={dictionary.hero} />
      <About dictionary={dictionary.about} />
      <Roles dictionary={dictionary.roles} />
      <Capabilities dictionary={dictionary.capabilities} />
      <Work dictionary={dictionary.work} />
      <GitHubShowcase dictionary={dictionary.github} />
      <TechStack dictionary={dictionary.techStack} />
      <FAQ dictionary={dictionary.faq} />
      <Contact dictionary={dictionary.contact} />
    </>
  );
}
