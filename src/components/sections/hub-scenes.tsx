import {
  AlertCircle,
  Check,
  FileText,
  MessageSquare,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { ErrorBoundary } from "@/components/common/error-boundary";
import { IdeaBoardViewer } from "@/components/sections/idea-board-viewer";
import type { DestinationScene, HubPreviewImage } from "@/types/hub";

export const SiteStoriesScene = () => {
  return (
    <div
      aria-hidden="true"
      className="flex items-end justify-center gap-1.5 sm:gap-2.5 py-2 max-w-full select-none"
    >
      {/* Left story: 01 Living room — Action Required */}
      <div className="w-[82px] sm:w-[90px] min-h-[154px] sm:min-h-[168px] shrink-0 rounded-2xl border border-outline-variant/80 bg-card p-1 sm:p-1.5 shadow-sm transition-transform duration-500 ease-out group-hover:-translate-x-2 group-hover:-rotate-3 motion-reduce:transition-none motion-reduce:transform-none flex">
        <div className="relative flex flex-1 flex-col justify-between gap-2 rounded-[10px] bg-surface-container p-2">
          <div className="space-y-1.5">
            <div className="flex gap-1">
              <span className="h-0.5 flex-1 rounded-full bg-on-surface" />
              <span className="h-0.5 flex-1 rounded-full bg-outline-variant" />
              <span className="h-0.5 flex-1 rounded-full bg-outline-variant" />
            </div>
            <span className="inline-block rounded bg-card/90 px-1.5 py-0.5 font-label-mono text-[8px] text-on-surface-variant">
              01 / 03
            </span>
          </div>

          <div className="flex flex-col items-start gap-1 rounded-md border border-amber-500/35 bg-amber-500/10 px-1.5 py-1.5">
            <span className="inline-flex items-center gap-1 font-label-mono text-[7.5px] font-medium text-amber-700 dark:text-amber-300">
              <AlertCircle className="h-2.5 w-2.5 shrink-0" />
              Action
            </span>
            <p className="text-[8px] leading-tight text-on-surface">
              Window joint open
            </p>
          </div>

          <div className="space-y-0.5">
            <p className="font-headline text-[9.5px] font-semibold leading-tight text-on-surface">
              Living room
            </p>
            <p className="text-[8px] leading-tight text-on-surface-variant">
              Next: Drywall
            </p>
          </div>
        </div>
      </div>

      {/* Center focal story: 02 Kitchen — Pinned photo note */}
      <div className="w-[108px] sm:w-[122px] min-h-[184px] sm:min-h-[200px] shrink-0 rounded-2xl border border-primary/50 bg-card p-1 sm:p-1.5 shadow-md -translate-y-2 transition-transform duration-500 ease-out group-hover:-translate-y-3 motion-reduce:transition-none motion-reduce:transform-none flex">
        <div className="relative flex flex-1 flex-col justify-between gap-2 rounded-[10px] bg-primary/10 dark:bg-primary/20 p-2">
          <div className="space-y-1.5">
            <div className="flex gap-1">
              <span className="h-0.5 flex-1 rounded-full bg-primary" />
              <span className="h-0.5 flex-1 rounded-full bg-primary" />
              <span className="h-0.5 flex-1 rounded-full bg-outline-variant" />
            </div>
            <div className="flex items-center justify-between">
              <span className="rounded bg-card/90 px-1.5 py-0.5 font-label-mono text-[8px] font-medium text-on-surface">
                02 / 03
              </span>
              <span className="font-label-mono text-[8px] text-primary">
                Walk
              </span>
            </div>
          </div>

          {/* Room photo mock with numbered pin anchored on the exact spot */}
          <div className="relative space-y-1.5">
            <div className="relative h-14 w-full rounded-md border border-outline-variant/70 bg-card/70 p-1.5">
              <div className="grid h-full grid-cols-2 gap-1.5">
                <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low" />
                <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low" />
              </div>

              {/* Numbered pin anchored to the spot */}
              <span className="absolute right-2 top-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary font-label-mono text-[8px] font-bold text-on-primary shadow-sm ring-2 ring-card">
                1
              </span>
            </div>

            {/* Pinned client note bubble */}
            <div className="flex items-start gap-1 rounded-lg border border-primary/35 bg-card px-1.5 py-1 shadow-sm">
              <MessageSquare className="h-2.5 w-2.5 text-primary shrink-0 mt-0.5" />
              <p className="text-[8px] leading-tight font-medium text-on-surface">
                Island outlet height
              </p>
            </div>
          </div>

          <div className="space-y-0.5">
            <p className="font-headline text-[10px] font-semibold leading-tight text-on-surface">
              Kitchen
            </p>
            <p className="text-[8px] leading-tight text-on-surface-variant">
              Next: Cabinets
            </p>
          </div>
        </div>
      </div>

      {/* Right story: 03 Hallway — Approved */}
      <div className="w-[82px] sm:w-[90px] min-h-[154px] sm:min-h-[168px] shrink-0 rounded-2xl border border-outline-variant/80 bg-card p-1 sm:p-1.5 shadow-sm transition-transform duration-500 ease-out group-hover:translate-x-2 group-hover:rotate-3 motion-reduce:transition-none motion-reduce:transform-none flex">
        <div className="relative flex flex-1 flex-col justify-between gap-2 rounded-[10px] bg-surface-container p-2">
          <div className="space-y-1.5">
            <div className="flex gap-1">
              <span className="h-0.5 flex-1 rounded-full bg-on-surface" />
              <span className="h-0.5 flex-1 rounded-full bg-on-surface" />
              <span className="h-0.5 flex-1 rounded-full bg-on-surface" />
            </div>
            <span className="inline-block rounded bg-card/90 px-1.5 py-0.5 font-label-mono text-[8px] text-on-surface-variant">
              03 / 03
            </span>
          </div>

          <div className="flex flex-col items-center justify-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 py-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600/20 text-emerald-700 dark:text-emerald-300">
              <Check className="h-3 w-3" />
            </span>
            <span className="font-label-mono text-[8px] font-medium text-emerald-700 dark:text-emerald-300">
              Approved
            </span>
          </div>

          <div className="space-y-0.5">
            <p className="font-headline text-[9.5px] font-semibold leading-tight text-on-surface">
              Hallway
            </p>
            <p className="text-[8px] leading-tight text-on-surface-variant">
              Next: Prime coat
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ToolsPaletteScene = () => {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-[330px] overflow-hidden rounded-xl border border-outline-variant/80 bg-card shadow-sm select-none transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none"
    >
      {/* Search row */}
      <div className="flex items-center gap-2 border-b border-outline-variant/60 px-3.5 py-2.5 text-xs">
        <Search className="h-3.5 w-3.5 text-on-surface-variant" />
        <span className="font-medium text-on-surface">pdf</span>
        <kbd className="ml-auto rounded border border-outline-variant px-1.5 py-0.5 font-label-mono text-[10px] text-on-surface-variant">
          ⌘K
        </kbd>
      </div>

      {/* Command items */}
      <div className="p-1.5 space-y-1 text-xs">
        <div className="flex items-center gap-2.5 rounded-lg bg-primary/10 px-2.5 py-2 text-on-surface">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary text-on-primary">
            <Sparkles className="h-3 w-3" />
          </span>
          <span className="font-medium">Refine a PDF</span>
          <span className="ml-auto font-label-mono text-[10px] text-primary">↵</span>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-on-surface-variant">
          <span className="flex h-5 w-5 items-center justify-center rounded-md border border-outline-variant/70 bg-surface-container-low">
            <Plus className="h-3 w-3" />
          </span>
          <span>Generate a PDF</span>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-on-surface-variant">
          <span className="flex h-5 w-5 items-center justify-center rounded-md border border-outline-variant/70 bg-surface-container-low">
            <FileText className="h-3 w-3" />
          </span>
          <span>Summarise a document</span>
        </div>
      </div>

      {/* Utility status bar */}
      <div className="flex items-center justify-between gap-2 border-t border-outline-variant/60 bg-surface-container-low px-3.5 py-2 font-label-mono text-[10px] text-on-surface-variant">
        <span>Document tools</span>
        <span>Fast &amp; private</span>
      </div>
    </div>
  );
};

export const LearnStackScene = () => {
  return (
    <div
      aria-hidden="true"
      className="relative h-[200px] w-full max-w-[290px] select-none"
    >
      {/* Back card 1: Lock-in */}
      <div className="absolute inset-x-3 top-0 h-[132px] rounded-xl border border-outline-variant/70 bg-surface-container p-4 shadow-sm -rotate-3 -translate-x-2 opacity-75 transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:-translate-x-4 group-hover:-translate-y-2 motion-reduce:transition-none motion-reduce:transform-none">
        <span className="font-label-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
          Lock-in
        </span>
      </div>

      {/* Back card 2: Hype vs. Utility */}
      <div className="absolute inset-x-2 top-6 h-[132px] rounded-xl border border-outline-variant/80 bg-surface-container-low p-4 shadow-sm rotate-2 translate-x-2 opacity-90 transition-transform duration-500 ease-out group-hover:rotate-6 group-hover:translate-x-4 group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none">
        <span className="font-label-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
          Hype vs. utility
        </span>
      </div>

      {/* Front active card */}
      <div className="absolute inset-x-0 top-12 rounded-xl border border-outline-variant bg-card p-4 shadow-md transition-transform duration-500 ease-out group-hover:translate-y-1 motion-reduce:transition-none motion-reduce:transform-none">
        <span className="font-label-mono text-[10px] uppercase tracking-wider text-primary">
          Security
        </span>
        <p className="mt-1.5 font-headline text-base font-semibold leading-snug text-on-surface">
          Keep API keys out of your repo
        </p>
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-surface-container" />
          <div className="h-1.5 w-4/5 rounded-full bg-surface-container" />
          <div className="h-1.5 w-3/5 rounded-full bg-surface-container" />
        </div>
      </div>
    </div>
  );
};

interface DestinationScenePreviewProps {
  scene: DestinationScene;
  previewImage?: HubPreviewImage;
}

export const DestinationScenePreview = ({
  scene,
  previewImage,
}: DestinationScenePreviewProps) => {
  switch (scene) {
    case "idea-board":
      return previewImage ? (
        <ErrorBoundary>
          <IdeaBoardViewer image={previewImage} />
        </ErrorBoundary>
      ) : null;
    case "sitestories":
      return <SiteStoriesScene />;
    case "tools":
      return <ToolsPaletteScene />;
    case "learn":
      return <LearnStackScene />;
  }
};
