import { ImageResponse } from "next/og";
import { getDictionary } from "@/lib/dictionaries";
import { OgCard } from "@/lib/og-card";
import type { Dictionary } from "@/types/dictionary";

export const alt = "Case study by Emmanuel Galadima";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

type CaseStudyKey = keyof Dictionary["caseStudies"];

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dictionary = getDictionary();
  const project = dictionary.work.projectsData.find((item) => item.id === slug);
  const caseStudy = dictionary.caseStudies?.[slug as CaseStudyKey];

  return new ImageResponse(
    (
      <OgCard
        eyebrow="Case Study"
        title={caseStudy?.title ?? "Case Study"}
        description={
          caseStudy?.summary ??
          "A deeper look at the engineering behind the work."
        }
        tags={project?.capabilities.slice(0, 3)}
      />
    ),
    { ...size }
  );
}
