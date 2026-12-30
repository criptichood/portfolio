import { ImageResponse } from "next/og";
import { OgCard } from "@/lib/og-card";
import { getOpenSourceProject } from "@/lib/open-source";

export const alt = "Open source project by Emmanuel Galadima";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getOpenSourceProject(slug);

  return new ImageResponse(
    (
      <OgCard
        eyebrow="Open Source Project"
        title={project?.name ?? "Open Source"}
        description={
          project?.tagline ??
          "Open source desktop tools and web apps by Emmanuel Galadima."
        }
        tags={project?.topics.slice(0, 3)}
      />
    ),
    { ...size }
  );
}
