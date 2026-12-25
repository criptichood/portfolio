import { AlertCircle, Check, MessageSquare } from "lucide-react";
import type { HubPhoneScreenshot } from "@/types/hub";
import { cn } from "@/lib/utils";

interface FallbackScreenProps {
  slot: HubPhoneScreenshot["slot"];
}

const FallbackSiteStoriesScreen = ({ slot }: FallbackScreenProps) => {
  if (slot === "left") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#faf9f6] dark:bg-[#16171a] px-2.5 pb-3 pt-7 text-left">
        <div className="space-y-2">
          <div className="flex gap-1">
            <span className="h-0.5 flex-1 rounded-full bg-on-surface" />
            <span className="h-0.5 flex-1 rounded-full bg-outline-variant" />
            <span className="h-0.5 flex-1 rounded-full bg-outline-variant" />
          </div>
          <div className="flex items-center justify-between">
            <span className="font-label-mono text-[8px] text-on-surface-variant">
              01 / 03
            </span>
            <span className="font-label-mono text-[7.5px] text-on-surface-variant">
              Friday
            </span>
          </div>
          <p className="font-headline text-[11px] font-semibold leading-tight text-on-surface">
            Living room
          </p>
        </div>

        <div className="space-y-2">
          <div className="h-16 w-full rounded-lg border border-outline-variant/60 bg-surface-container/80 p-1.5">
            <div className="grid h-full grid-cols-2 gap-1">
              <div className="rounded bg-card/80" />
              <div className="rounded bg-card/80" />
            </div>
          </div>
          <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-2 py-1.5">
            <span className="inline-flex items-center gap-1 font-label-mono text-[7.5px] font-medium text-amber-700 dark:text-amber-300">
              <AlertCircle className="h-2.5 w-2.5 shrink-0" />
              Action Required
            </span>
            <p className="mt-0.5 text-[8.5px] leading-tight text-on-surface">
              Window joint still open
            </p>
          </div>
        </div>

        <div className="border-t border-outline-variant/50 pt-1.5">
          <span className="block font-label-mono text-[7px] uppercase tracking-wider text-on-surface-variant">
            What&apos;s next
          </span>
          <p className="text-[8.5px] font-medium text-on-surface">
            Drywall · Monday
          </p>
        </div>
      </div>
    );
  }

  if (slot === "right") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#faf9f6] dark:bg-[#16171a] px-2.5 pb-3 pt-7 text-left">
        <div className="space-y-2">
          <div className="flex gap-1">
            <span className="h-0.5 flex-1 rounded-full bg-on-surface" />
            <span className="h-0.5 flex-1 rounded-full bg-on-surface" />
            <span className="h-0.5 flex-1 rounded-full bg-on-surface" />
          </div>
          <div className="flex items-center justify-between">
            <span className="font-label-mono text-[8px] text-on-surface-variant">
              03 / 03
            </span>
            <span className="font-label-mono text-[7.5px] text-emerald-700 dark:text-emerald-400">
              Done
            </span>
          </div>
          <p className="font-headline text-[11px] font-semibold leading-tight text-on-surface">
            Hallway
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 py-4 px-2 text-center">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600/20 text-emerald-700 dark:text-emerald-300">
            <Check className="h-3.5 w-3.5" />
          </span>
          <span className="font-label-mono text-[8px] font-semibold text-emerald-700 dark:text-emerald-300">
            Approved
          </span>
          <p className="text-[8px] leading-tight text-on-surface-variant">
            Trim reveal confirmed
          </p>
        </div>

        <div className="border-t border-outline-variant/50 pt-1.5">
          <span className="block font-label-mono text-[7px] uppercase tracking-wider text-on-surface-variant">
            What&apos;s next
          </span>
          <p className="text-[8.5px] font-medium text-on-surface">
            Prime coat · Tuesday
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#faf9f6] dark:bg-[#16171a] px-3 pb-3.5 pt-8 text-left">
      <div className="space-y-2">
        <div className="flex gap-1">
          <span className="h-0.5 flex-1 rounded-full bg-primary" />
          <span className="h-0.5 flex-1 rounded-full bg-primary" />
          <span className="h-0.5 flex-1 rounded-full bg-outline-variant" />
        </div>
        <div className="flex items-center justify-between">
          <span className="font-label-mono text-[8.5px] font-medium text-on-surface">
            02 / 03
          </span>
          <span className="rounded-full bg-primary/15 px-1.5 py-0.5 font-label-mono text-[7.5px] font-medium text-primary">
            Maple St
          </span>
        </div>
        <p className="font-headline text-[12px] font-semibold leading-tight text-on-surface">
          Kitchen
        </p>
      </div>

      <div className="space-y-2">
        <div className="relative h-24 w-full rounded-xl border border-outline-variant/70 bg-surface-container p-2">
          <div className="grid h-full grid-cols-2 gap-1.5">
            <div className="rounded-md bg-card/90 border border-outline-variant/50" />
            <div className="rounded-md bg-card/90 border border-outline-variant/50" />
          </div>
          <span className="absolute right-3 top-3 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary font-label-mono text-[9px] font-bold text-on-primary shadow-md ring-2 ring-card">
            1
          </span>
        </div>

        <div className="flex items-start gap-1.5 rounded-xl border border-primary/35 bg-card px-2 py-1.5 shadow-sm">
          <MessageSquare className="h-3 w-3 text-primary shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="text-[9px] font-semibold leading-tight text-on-surface">
              Island outlet height
            </p>
            <p className="text-[7.5px] text-on-surface-variant">
              Sarah Chen · Client
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-outline-variant/50 pt-2">
        <span className="block font-label-mono text-[7.5px] uppercase tracking-wider text-on-surface-variant">
          What&apos;s next
        </span>
        <p className="text-[9px] font-medium text-on-surface">
          Cabinet delivery · Thursday
        </p>
      </div>
    </div>
  );
};

interface PhoneFrameProps {
  item: HubPhoneScreenshot;
  isCenter?: boolean;
}

const PhoneFrame = ({ item, isCenter = false }: PhoneFrameProps) => {
  const isIphone = item.device === "iphone";

  return (
    <div
      className={cn(
        "relative min-w-0 w-full select-none transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none",
        isCenter
          ? "z-20 -translate-y-2.5 group-hover:-translate-y-4"
          : item.slot === "left"
            ? "z-10 -rotate-3 translate-x-3 sm:translate-x-5 group-hover:-rotate-6 group-hover:translate-x-1"
            : "z-10 rotate-3 -translate-x-3 sm:-translate-x-5 group-hover:rotate-6 group-hover:-translate-x-1"
      )}
    >
      {/* Metallic side hardware buttons */}
      {isIphone ? (
        <>
          <span
            aria-hidden="true"
            className="absolute -left-[2px] top-[18%] h-4 w-[2px] rounded-l-sm bg-zinc-500/80 dark:bg-zinc-400/70"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[2px] top-[27%] h-7 w-[2px] rounded-l-sm bg-zinc-500/80 dark:bg-zinc-400/70"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[2px] top-[39%] h-7 w-[2px] rounded-l-sm bg-zinc-500/80 dark:bg-zinc-400/70"
          />
          <span
            aria-hidden="true"
            className="absolute -right-[2px] top-[28%] h-10 w-[2px] rounded-r-sm bg-zinc-500/80 dark:bg-zinc-400/70"
          />
        </>
      ) : (
        <>
          <span
            aria-hidden="true"
            className="absolute -right-[2px] top-[24%] h-7 w-[2px] rounded-r-sm bg-zinc-500/80 dark:bg-zinc-400/70"
          />
          <span
            aria-hidden="true"
            className="absolute -right-[2px] top-[37%] h-11 w-[2px] rounded-r-sm bg-zinc-500/80 dark:bg-zinc-400/70"
          />
        </>
      )}

      {/* Outer chassis */}
      <div
        className={cn(
          "relative aspect-[9/19.5] w-full bg-gradient-to-b from-zinc-700 via-zinc-900 to-zinc-800 shadow-[0_20px_42px_-16px_rgba(0,0,0,0.45)] ring-1 ring-white/15 dark:ring-white/20",
          isIphone
            ? "rounded-[22px] sm:rounded-[30px]"
            : "rounded-[18px] sm:rounded-[24px]"
        )}
      >
        {/* Inner screen bezel */}
        <div
          className={cn(
            "absolute inset-[4px] sm:inset-[5px] overflow-hidden bg-zinc-950 ring-1 ring-black/40",
            isIphone
              ? "rounded-[18px] sm:rounded-[25px]"
              : "rounded-[14px] sm:rounded-[19px]"
          )}
        >
          {/* Top camera cutout: Dynamic Island (iPhone) or punch-hole (Android) */}
          {isIphone ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[5px] sm:top-[6px] z-20 flex h-[8px] sm:h-[10px] w-[28%] -translate-x-1/2 items-center justify-end rounded-full bg-black px-1 shadow-sm"
            >
              <span className="h-[4px] w-[4px] rounded-full bg-zinc-800 ring-1 ring-indigo-400/25" />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[6px] sm:top-[7px] z-20 h-[6px] w-[6px] sm:h-[7px] sm:w-[7px] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/15"
            />
          )}

          {/* Screen content: real screenshot if provided, otherwise clean mobile UI fallback */}
          {item.src ? (
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          ) : (
            <FallbackSiteStoriesScreen slot={item.slot} />
          )}

          {/* Subtle glass reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.06]"
          />

          {/* Bottom home gesture indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[5px] left-1/2 z-20 h-[3px] w-[32%] -translate-x-1/2 rounded-full bg-zinc-900/35 dark:bg-white/35"
          />
        </div>
      </div>
    </div>
  );
};

interface SiteStoriesShowcaseProps {
  screenshots?: readonly HubPhoneScreenshot[];
}

const DEFAULT_SLOTS: readonly HubPhoneScreenshot[] = [
  {
    slot: "left",
    device: "iphone",
    label: "Walkthrough",
    alt: "SiteStories room walkthrough on iPhone",
  },
  {
    slot: "center",
    device: "iphone",
    label: "Pinned note",
    alt: "SiteStories pinned client note on iPhone",
  },
  {
    slot: "right",
    device: "android",
    label: "Sign-off",
    alt: "SiteStories room approval on Android",
  },
];

export const SiteStoriesShowcase = ({
  screenshots,
}: SiteStoriesShowcaseProps) => {
  const items = screenshots?.length === 3 ? screenshots : DEFAULT_SLOTS;
  const left = items.find((item) => item.slot === "left") ?? items[0];
  const center = items.find((item) => item.slot === "center") ?? items[1];
  const right = items.find((item) => item.slot === "right") ?? items[2];

  return (
    <div className="grid w-full max-w-[430px] grid-cols-[1fr_1.15fr_1fr] items-end gap-0 pt-3">
      <PhoneFrame item={left} />
      <PhoneFrame item={center} isCenter />
      <PhoneFrame item={right} />
    </div>
  );
};
