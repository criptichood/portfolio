import { HubHero } from "@/components/sections/hub-hero";
import { HubApps } from "@/components/sections/hub-apps";
import { HubProof } from "@/components/sections/hub-proof";

export default async function LangHomePage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;

  return (
    <>
      <HubHero lang={lang} />
      <HubApps />
      <HubProof lang={lang} />
    </>
  );
}
