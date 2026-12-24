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
import { OG_IMAGE, siteUrl } from "@/lib/site";

const dictionary = getDictionary();
const canonical = siteUrl("/portfolio");

export const metadata: Metadata = {
  title: "Portfolio",
  description: dictionary.metadata.description,
  alternates: {
    canonical,
  },
  openGraph: {
    type: "website",
    url: canonical,
    title: "Portfolio | criptichood",
    description: dictionary.metadata.description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | criptichood",
    description: dictionary.metadata.description,
    images: [OG_IMAGE.url],
  },
};

export default function PortfolioPage() {
  return (
    <>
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
