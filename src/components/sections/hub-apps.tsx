import { ArrowUpRight } from "lucide-react";
import { DestinationScenePreview } from "@/components/sections/hub-scenes";
import { HUB_DESTINATIONS } from "@/lib/apps";
import type { HubDestination } from "@/types/hub";

const FeaturedDestinationCard = ({ item }: { item: HubDestination }) => {
  const isLive = item.status === "live" && Boolean(item.url);

  const inner = (
    <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-outline-variant/70 bg-card transition-colors duration-200 group-hover:border-primary/60">
      <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-9 lg:border-r border-b lg:border-b-0 border-outline-variant/60">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-label-mono text-xs text-on-surface-variant">
              {item.indexLabel} / 04
            </span>
            {!isLive && (
              <span className="font-label-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                Coming soon
              </span>
            )}
          </div>

          <div className="space-y-2 pt-2">
            <h3 className="font-headline text-3xl sm:text-4xl font-semibold tracking-tight text-on-surface">
              {item.name}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-on-surface-variant">
              {item.description}
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 pt-6 border-t border-outline-variant/40">
          <span className="font-label-mono text-xs text-primary">
            {item.domain}
          </span>
          <span className="inline-flex items-center gap-1.5 font-label-mono text-xs font-medium text-on-surface group-hover:text-primary transition-colors">
            {isLive ? "Open app" : item.accessLabel}
            {isLive && (
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
            )}
          </span>
        </div>
      </div>

      <div className="lg:col-span-7 hub-dot-stage flex items-center justify-center p-4 sm:p-10 min-h-[260px] sm:min-h-[300px] overflow-hidden">
        <DestinationScenePreview scene={item.scene} />
      </div>
    </div>
  );

  if (isLive && item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
      >
        {inner}
      </a>
    );
  }

  return <div className="group">{inner}</div>;
};

const SecondaryDestinationTile = ({ item }: { item: HubDestination }) => {
  const isLive = item.status === "live" && Boolean(item.url);

  const inner = (
    <div className="flex h-full flex-col justify-between p-5 sm:p-7 bg-card transition-colors duration-200 group-hover:bg-surface-container-low/50">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-label-mono text-xs text-on-surface-variant">
            {item.indexLabel}
          </span>
          {!isLive && (
            <span className="font-label-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
              Coming soon
            </span>
          )}
        </div>

        <div className="flex min-h-[220px] sm:min-h-[240px] items-center justify-center py-5 sm:py-6 overflow-hidden">
          <DestinationScenePreview scene={item.scene} />
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-outline-variant/40">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-headline text-2xl font-semibold tracking-tight text-on-surface">
            {item.name}
          </h3>
          <span className="font-label-mono text-[11px] text-on-surface-variant shrink-0">
            {item.accessLabel}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-on-surface-variant">
          {item.description}
        </p>
        <div className="flex items-center justify-between pt-1 font-label-mono text-xs">
          <span className={isLive ? "text-primary" : "text-on-surface-variant"}>
            {item.domain}
          </span>
          {isLive && (
            <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
          )}
        </div>
      </div>
    </div>
  );

  if (isLive && item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {inner}
      </a>
    );
  }

  return <div className="group h-full">{inner}</div>;
};

export const HubApps = () => {
  const [featured, ...secondary] = HUB_DESTINATIONS;

  return (
    <section id="explore" className="py-16 md:py-24 bg-surface-container-low/40">
      <div className="container mx-auto max-w-6xl px-4 md:px-6 space-y-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between border-b border-outline-variant/60 pb-5">
          <h2 className="font-headline-xl text-headline-md md:text-headline-xl text-on-surface">
            Explore
          </h2>
          <span className="font-label-mono text-xs uppercase tracking-widest text-on-surface-variant">
            01 / 04 destinations
          </span>
        </div>

        {featured && <FeaturedDestinationCard item={featured} />}

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant/60 overflow-hidden rounded-2xl border border-outline-variant/70 bg-card">
          {secondary.map((item) => (
            <SecondaryDestinationTile key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
