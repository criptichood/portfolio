import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { JsonLd } from "@/components/common/json-ld";
import { GithubIcon } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { getDictionary } from "@/lib/dictionaries";
import { siteUrl } from "@/lib/site";
import type { Dictionary } from "@/types/dictionary";

type CaseStudyKey = keyof Dictionary["caseStudies"];

export function generateStaticParams() {
  return [{ slug: "ibuild3" }];
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const dictionary = getDictionary();
  const caseStudy = dictionary.caseStudies?.[slug as CaseStudyKey];
  const pageTitle = caseStudy
    ? `${caseStudy.title} Case Study | Emmanuel Galadima`
    : "Work | Emmanuel Galadima";
  const description = caseStudy?.summary ?? dictionary.metadata.description;
  const canonical = siteUrl(`/work/${slug}`);

  return {
    title: { absolute: pageTitle },
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: pageTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
    },
  };
}

export default async function CaseStudyPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const dictionary = getDictionary();

  const project = dictionary.work.projectsData.find((p) => p.id === slug);
  const caseStudy = dictionary.caseStudies?.[slug as CaseStudyKey];

  if (!project || !caseStudy) {
    notFound();
  }

  const sections = Object.values(caseStudy.sections);
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Portfolio",
        item: siteUrl("/portfolio"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: caseStudy.title,
        item: siteUrl(`/work/${slug}`),
      },
    ],
  };

  return (
    <main className="py-24 md:py-32">
      <JsonLd data={breadcrumbSchema} />
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="mb-12">
          <Button asChild variant="ghost" className="mb-6">
            <Link href="/portfolio#work">
              <ArrowLeft className="h-4 w-4 mr-2" />
              {caseStudy.backToWork}
            </Link>
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
            {caseStudy.title}
          </h1>
          {project.role && (
            <p className="text-xl font-medium text-primary font-headline mb-4">
              {project.role}
            </p>
          )}
          <p className="text-lg text-muted-foreground mb-6">
            {caseStudy.summary}
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.capabilities?.map((cap: string) => (
              <span
                key={cap}
                className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
              >
                {cap}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4 mb-8">
            {project.githubUrl && (
              <Button asChild variant="outline" size="sm">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon className="h-4 w-4 mr-2" /> GitHub
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button asChild variant="outline" size="sm">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4 mr-2" /> Live Demo
                </a>
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-8">
          {sections.map((section) => (
            <Card key={section.title} className="p-6">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardDescription className="text-base text-muted-foreground">
                {section.body}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
