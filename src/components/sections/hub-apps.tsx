import { ArrowUpRight } from "lucide-react";
import { DestinationScenePreview } from "@/components/sections/hub-scenes";
import { HUB_DESTINATIONS } from "@/lib/apps";
import type { HubDestination } from "@/types/hub";
import { cn } from "@/lib/utils";

interface LiveDestinationCardProps {
  item: HubDestination;
  totalCount: number;
}

const LiveDestinationCard = ({
  item,
  totalCount,
}: LiveDestinationCardProps) => {
  const hasInteractivePreview = Boolean(item.previewImage);
  const totalLabel = String(totalCount).padStart(2, "0");

  const cardContent = (
    <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-outline-variant/70 bg-card transition-colors duration-200 group-hover:border-primary/50 hover:border-primary/50">
      <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-9 lg:border-r border-b lg:border-b-0 border-outline-variant/60">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-label-mono text-xs text-on-surface-variant">
              {item.indexLabel} / {totalLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 font-label-mono text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-headline text-3xl sm:text-4xl font-semibold tracking-tight text-on-surface">
                {item.name}
              </h3>
              <span className="font-label-mono text-[11px] text-on-surface-variant">
                {item.accessLabel}
              </span>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-on-surface-variant">
              {item.description}
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 pt-6 border-t border-outline-variant/40">
          {hasInteractivePreview && item.url ? (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link flex w-full items-center justify-between gap-4 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="font-label-mono text-xs text-primary group-hover/link:underline">
                {item.domain}
              </span>
              <span className="inline-flex items-center gap-1.5 font-label-mono text-xs font-medium text-on-surface group-hover/link:text-primary transition-colors">
                Open app
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
              </span>
            </a>
          ) : (
            <>
              <span className="font-label-mono text-xs text-primary">
                {item.domain}
              </span>
              <span className="inline-flex items-center gap-1.5 font-label-mono text-xs font-medium text-on-surface group-hover:text-primary transition-colors">
                Open app
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
              </span>
            </>
          )}
        </div>
      </div>

      <div
        className={cn(
          "lg:col-span-7 overflow-hidden",
          hasInteractivePreview
            ? "min-h-[340px] sm:min-h-[400px] bg-[#1d1b18]"
            : "bg-surface-container-low/80 dark:bg-surface-container/60 flex items-center justify-center px-4 sm:px-8 py-6 sm:py-8 min-h-[300px] sm:min-h-[360px]"
        )}
      >
        <DestinationScenePreview
          scene={item.scene}
          previewImage={item.previewImage}
          phoneScreenshots={item.phoneScreenshots}
        />
      </div>
    </div>
  );

  if (!hasInteractivePreview && item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {cardContent}
      </a>
    );
  }

  return cardContent;
};

interface RoadmapTileProps {
  item: HubDestination;
}

const RoadmapTile = ({ item }: RoadmapTileProps) => {
  return (
    <div className="flex flex-col justify-between gap-4 p-5 sm:p-6">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <span className="font-label-mono text-xs text-on-surface-variant">
            {item.indexLabel}
          </span>
          <span className="rounded-full border border-outline-variant/70 bg-surface-container-low px-2.5 py-0.5 font-label-mono text-[10.5px] uppercase tracking-wider text-on-surface-variant">
            Not deployed
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-headline text-xl font-semibold tracking-tight text-on-surface">
            {item.name}
          </h3>
          <span className="font-label-mono text-[11px] text-on-surface-variant shrink-0">
            {item.accessLabel}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-on-surface-variant">
          {item.description}
        </p>
      </div>

      <div className="pt-3 border-t border-outline-variant/40 font-label-mono text-xs text-on-surface-variant">
        Coming later
      </div>
    </div>
  );
};

export const HubApps = () => {
  const liveDestinations = HUB_DESTINATIONS.filter(
    (destination) => destination.status === "live"
  );
  const plannedDestinations = HUB_DESTINATIONS.filter(
    (destination) => destination.status !== "live"
  );
  const totalCount = HUB_DESTINATIONS.length;

  return (
    <section id="explore" className="py-16 md:py-24 bg-surface-container-low/40 scroll-mt-20">
      <div className="container mx-auto max-w-6xl px-4 md:px-6 space-y-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between border-b border-outline-variant/60 pb-5">
          <h2 className="font-headline-xl text-headline-md md:text-headline-xl text-on-surface">
            Explore
          </h2>
          <span className="font-label-mono text-xs uppercase tracking-widest text-on-surface-variant">
            {String(liveDestinations.length).padStart(2, "0")} /{" "}
            {String(totalCount).padStart(2, "0")} live
          </span>
        </div>

        <div className="space-y-6">
          {liveDestinations.map((item) => (
            <LiveDestinationCard
              key={item.id}
              item={item}
              totalCount={totalCount}
            />
          ))}
        </div>

        {plannedDestinations.length > 0 && (
          <div id="roadmap" className="space-y-3 pt-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-label-mono text-xs uppercase tracking-widest text-on-surface-variant">
                On the roadmap
              </span>
              <span className="font-label-mono text-[11px] text-on-surface-variant">
                {String(plannedDestinations.length).padStart(2, "0")} planned
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-outline-variant/60 overflow-hidden rounded-2xl border border-outline-variant/60 bg-card/75">
              {plannedDestinations.map((item) => (
                <RoadmapTile key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
