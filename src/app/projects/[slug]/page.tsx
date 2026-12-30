import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { JsonLd } from "@/components/common/json-ld";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GithubIcon } from "@/lib/data";
import {
  OPEN_SOURCE_PROJECTS,
  getOpenSourceProject,
} from "@/lib/open-source";
import { SITE_URL, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return OPEN_SOURCE_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getOpenSourceProject(slug);
  const title = project
    ? `${project.name} | Open Source Project | Emmanuel Galadima`
    : "Open Source Project | Emmanuel Galadima";
  const description = project?.tagline ?? "Open source projects by Emmanuel Galadima.";
  const canonical = siteUrl(`/projects/${slug}`);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function OpenSourceProjectPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const project = getOpenSourceProject(slug);

  if (!project) {
    notFound();
  }

  const canonical = siteUrl(`/projects/${project.slug}`);
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.tagline,
    codeRepository: project.repoUrl,
    url: canonical,
    author: { "@id": `${SITE_URL}/#person` },
    keywords: project.topics.join(", "),
  };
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
        name: project.name,
        item: canonical,
      },
    ],
  };

  return (
    <main className="py-24 md:py-32">
      <JsonLd data={softwareSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/portfolio#github">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Open Source
          </Link>
        </Button>

        <div className="mb-12">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="font-label-mono text-xs uppercase tracking-widest text-primary">
              Open Source
            </span>
            <span className="rounded-full border border-outline-variant/70 bg-surface-container-low px-2.5 py-0.5 font-label-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
              {project.status}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
            {project.name}
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            {project.tagline}
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
              >
                {topic}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon className="h-4 w-4 mr-2" /> GitHub repository
                <ExternalLink className="h-3.5 w-3.5 ml-2" />
              </a>
            </Button>
          </div>
        </div>

        <div className="space-y-8">
          <Card className="p-6">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                Overview
              </CardTitle>
            </CardHeader>
            <div className="space-y-4 text-base text-muted-foreground">
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Card>

          <section>
            <h2 className="font-headline text-2xl md:text-3xl mb-4">
              What it does
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {project.highlights.map((highlight) => (
                <Card key={highlight.title} className="p-6">
                  <h3 className="font-headline text-lg font-semibold mb-2">
                    {highlight.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {highlight.body}
                  </p>
                </Card>
              ))}
            </div>
          </section>

          <Card className="p-6">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                Status and notes
              </CardTitle>
            </CardHeader>
            <CardDescription className="text-base text-muted-foreground">
              <ul className="space-y-2">
                {project.notes.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <span className="text-primary mt-1.5 text-[8px]">●</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </CardDescription>
          </Card>
        </div>
      </div>
    </main>
  );
}
