import { HubHero } from "@/components/sections/hub-hero";
import { HubApps } from "@/components/sections/hub-apps";
import { HubOpenSource } from "@/components/sections/hub-open-source";
import { HubProof } from "@/components/sections/hub-proof";
import { getDictionary } from "@/lib/dictionaries";

export default function HomePage() {
  const dictionary = getDictionary();

  return (
    <>
      <HubHero />
      <HubApps />
      <HubOpenSource dictionary={dictionary.github} />
      <HubProof />
    </>
  );
}
