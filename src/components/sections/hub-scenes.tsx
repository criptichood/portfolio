import {
  Calendar,
  Check,
  FileText,
  MessageSquare,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import type { DestinationScene } from "@/types/hub";

export const IdeaBoardScene = () => {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-[540px] py-4 select-none"
    >
      <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-card px-3 py-1 font-label-mono text-[11px] text-on-surface-variant shadow-sm mb-3">
        <Calendar className="h-3 w-3 text-primary" />
        <span>Thu 10 Dec</span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 rounded-2xl border border-outline-variant/70 bg-card/90 p-2 sm:p-4 shadow-sm">
        {/* Column 1: To do */}
        <div className="min-w-0 space-y-1.5 sm:space-y-2">
          <div className="flex items-center justify-between px-0.5 sm:px-1 font-label-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider text-on-surface-variant">
            <span>To do</span>
            <span>3</span>
          </div>
          <div className="rounded-lg border border-outline-variant/60 bg-surface-container-low p-1.5 sm:p-2.5 text-[10px] sm:text-[11px] leading-snug text-on-surface">
            <p className="font-medium">Draft launch post</p>
            <span className="mt-1 block font-label-mono text-[9.5px] sm:text-[10px] text-on-surface-variant">
              #content
            </span>
          </div>
          <div className="rounded-lg bg-amber-200/90 dark:bg-amber-300/90 p-1.5 sm:p-2.5 text-[10px] sm:text-[11px] leading-snug text-amber-950 shadow-sm -rotate-1 sm:-rotate-2 transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:rotate-1 motion-reduce:transition-none motion-reduce:transform-none">
            <p className="font-medium">Ask about pricing</p>
            <span className="mt-1 block font-label-mono text-[9.5px] sm:text-[10px] text-amber-950/80">
              note
            </span>
          </div>
        </div>

        {/* Column 2: Doing */}
        <div className="min-w-0 space-y-1.5 sm:space-y-2">
          <div className="flex items-center justify-between px-0.5 sm:px-1 font-label-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider text-on-surface-variant">
            <span>Doing</span>
            <span>2</span>
          </div>
          <div className="relative rounded-lg border border-primary/50 bg-surface-container-low p-1.5 sm:p-2.5 text-[10px] sm:text-[11px] leading-snug text-on-surface shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:transform-none">
            <span className="absolute -top-1.5 right-2 h-2.5 w-2.5 rounded-full bg-primary shadow-sm" />
            <p className="font-medium">Ship Tools beta</p>
            <div className="mt-1.5 sm:mt-2 space-y-1 text-[9.5px] sm:text-[10px] text-on-surface-variant">
              <div className="flex items-center gap-1">
                <span className="inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-[3px] bg-primary text-on-primary">
                  <Check className="h-2 w-2" />
                </span>
                <span className="truncate">Auth</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-[3px] bg-primary text-on-primary">
                  <Check className="h-2 w-2" />
                </span>
                <span className="truncate">Keys</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="inline-block h-3 w-3 shrink-0 rounded-[3px] border border-outline-variant" />
                <span className="truncate">Docs</span>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-outline-variant/60 bg-surface-container-low p-1.5 sm:p-2 text-[10px] sm:text-[11px] text-on-surface-variant">
            <p>Board sharing</p>
            <span className="mt-1 block font-label-mono text-[9.5px] sm:text-[10px]">agent</span>
          </div>
        </div>

        {/* Column 3: Done */}
        <div className="min-w-0 space-y-1.5 sm:space-y-2">
          <div className="flex items-center justify-between px-0.5 sm:px-1 font-label-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider text-on-surface-variant">
            <span>Done</span>
            <span>4</span>
          </div>
          <div className="rounded-lg border border-outline-variant/60 bg-surface-container-low p-1.5 sm:p-2.5 text-[10px] sm:text-[11px] leading-snug text-on-surface-variant">
            <p className="font-medium text-on-surface">Calendar view</p>
            <span className="mt-1 block font-label-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
              Done
            </span>
          </div>
          <div className="rounded-lg border border-outline-variant/60 bg-surface-container-low p-1.5 sm:p-2.5 text-[10px] sm:text-[11px] leading-snug text-on-surface-variant">
            <p className="font-medium text-on-surface">Agent tokens</p>
            <span className="mt-1 block font-label-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
              Done
            </span>
          </div>
        </div>
      </div>

      <div className="hidden sm:flex justify-end mt-3">
        <span className="inline-flex items-center rounded-md border border-primary/35 bg-primary/10 px-3 py-1 font-label-mono text-[11px] text-primary">
          agent pinned &ldquo;Docs&rdquo;
        </span>
      </div>
    </div>
  );
};

export const SiteStoriesScene = () => {
  return (
    <div
      aria-hidden="true"
      className="flex items-end justify-center gap-1.5 sm:gap-2.5 py-2 max-w-full select-none"
    >
      {/* Left story: Day 12 Framing */}
      <div className="w-[82px] sm:w-[90px] min-h-[154px] sm:min-h-[168px] shrink-0 rounded-2xl border border-outline-variant/80 bg-card p-1 sm:p-1.5 shadow-sm transition-transform duration-500 ease-out group-hover:-translate-x-2 group-hover:-rotate-3 motion-reduce:transition-none motion-reduce:transform-none flex">
        <div className="relative flex flex-1 flex-col justify-between gap-2 rounded-[10px] bg-surface-container p-2">
          <div className="space-y-1.5">
            <div className="flex gap-1">
              <span className="h-0.5 flex-1 rounded-full bg-on-surface" />
              <span className="h-0.5 flex-1 rounded-full bg-outline-variant" />
              <span className="h-0.5 flex-1 rounded-full bg-outline-variant" />
            </div>
            <span className="inline-block rounded bg-card/90 px-1.5 py-0.5 font-label-mono text-[8.5px] text-on-surface-variant">
              Day 12
            </span>
          </div>

          {/* Simple framing elevation lines */}
          <div className="grid grid-cols-3 gap-1 px-0.5 opacity-60">
            <div className="h-9 rounded-sm border border-outline-variant bg-card/50" />
            <div className="h-9 rounded-sm border border-outline-variant bg-card/50" />
            <div className="h-9 rounded-sm border border-outline-variant bg-card/50" />
          </div>

          <div className="space-y-0.5">
            <p className="font-headline text-[9.5px] font-semibold leading-tight text-on-surface">
              Framing
            </p>
            <p className="text-[8.5px] leading-tight text-on-surface-variant">
              Trusses set
            </p>
          </div>
        </div>
      </div>

      {/* Center focal story: Day 14 Site Log with circled area + client comment bubble */}
      <div className="w-[106px] sm:w-[120px] min-h-[182px] sm:min-h-[198px] shrink-0 rounded-2xl border border-primary/50 bg-card p-1 sm:p-1.5 shadow-md -translate-y-2 transition-transform duration-500 ease-out group-hover:-translate-y-3 motion-reduce:transition-none motion-reduce:transform-none flex">
        <div className="relative flex flex-1 flex-col justify-between gap-2 rounded-[10px] bg-primary/10 dark:bg-primary/20 p-2">
          <div className="space-y-1.5">
            <div className="flex gap-1">
              <span className="h-0.5 flex-1 rounded-full bg-primary" />
              <span className="h-0.5 flex-1 rounded-full bg-primary" />
              <span className="h-0.5 flex-1 rounded-full bg-outline-variant" />
            </div>
            <div className="flex items-center justify-between">
              <span className="rounded bg-card/90 px-1.5 py-0.5 font-label-mono text-[8.5px] font-medium text-on-surface">
                Day 14
              </span>
              <span className="font-label-mono text-[8.5px] text-primary">
                Log
              </span>
            </div>
          </div>

          {/* Site structure visual with circled hotspot & comment bubble */}
          <div className="relative space-y-1.5">
            <div className="relative h-14 w-full rounded-md border border-outline-variant/70 bg-card/70 p-1.5">
              {/* Architectural wall/window grid */}
              <div className="grid h-full grid-cols-2 gap-1.5">
                <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low" />
                <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low" />
              </div>

              {/* Circled area needing attention */}
              <span className="absolute right-2 top-1.5 h-5 w-5 rounded-full border-[1.5px] border-dashed border-primary bg-primary/15" />
            </div>

            {/* Client/contractor clarification bubble */}
            <div className="flex items-start gap-1 rounded-lg border border-primary/35 bg-card px-1.5 py-1 shadow-sm">
              <MessageSquare className="h-2.5 w-2.5 text-primary shrink-0 mt-0.5" />
              <p className="text-[8.5px] leading-tight font-medium text-on-surface">
                Outlet height ok?
              </p>
            </div>
          </div>

          <div className="space-y-0.5">
            <p className="font-headline text-[10px] font-semibold leading-tight text-on-surface">
              Electrical
            </p>
            <p className="text-[8.5px] leading-tight text-on-surface-variant">
              1 client note
            </p>
          </div>
        </div>
      </div>

      {/* Right story: Day 15 Sign-off */}
      <div className="w-[82px] sm:w-[90px] min-h-[154px] sm:min-h-[168px] shrink-0 rounded-2xl border border-outline-variant/80 bg-card p-1 sm:p-1.5 shadow-sm transition-transform duration-500 ease-out group-hover:translate-x-2 group-hover:rotate-3 motion-reduce:transition-none motion-reduce:transform-none flex">
        <div className="relative flex flex-1 flex-col justify-between gap-2 rounded-[10px] bg-surface-container p-2">
          <div className="space-y-1.5">
            <div className="flex gap-1">
              <span className="h-0.5 flex-1 rounded-full bg-on-surface" />
              <span className="h-0.5 flex-1 rounded-full bg-on-surface" />
              <span className="h-0.5 flex-1 rounded-full bg-on-surface" />
            </div>
            <span className="inline-block rounded bg-card/90 px-1.5 py-0.5 font-label-mono text-[8.5px] text-on-surface-variant">
              Day 15
            </span>
          </div>

          <div className="flex flex-col items-center justify-center gap-1 rounded-md border border-outline-variant/60 bg-card/70 py-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Check className="h-3 w-3" />
            </span>
            <span className="font-label-mono text-[8.5px] text-on-surface-variant">
              Clarified
            </span>
          </div>

          <div className="space-y-0.5">
            <p className="font-headline text-[9.5px] font-semibold leading-tight text-on-surface">
              Sign-off
            </p>
            <p className="text-[8.5px] leading-tight text-on-surface-variant">
              Ready next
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
}

export const DestinationScenePreview = ({ scene }: DestinationScenePreviewProps) => {
  switch (scene) {
    case "idea-board":
      return <IdeaBoardScene />;
    case "sitestories":
      return <SiteStoriesScene />;
    case "tools":
      return <ToolsPaletteScene />;
    case "learn":
      return <LearnStackScene />;
  }
};
