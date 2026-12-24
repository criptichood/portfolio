import { HubHero } from "@/components/sections/hub-hero";
import { HubApps } from "@/components/sections/hub-apps";
import { HubProof } from "@/components/sections/hub-proof";

export default function HomePage() {
  return (
    <>
      <HubHero />
      <HubApps />
      <HubProof />
    </>
  );
}
