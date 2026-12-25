import { FileText, Plus, Search, Sparkles } from "lucide-react";
import { ErrorBoundary } from "@/components/common/error-boundary";
import { IdeaBoardViewer } from "@/components/sections/idea-board-viewer";
import { SiteStoriesShowcase } from "@/components/sections/site-stories-showcase";
import type {
  DestinationScene,
  HubPhoneScreenshot,
  HubPreviewImage,
} from "@/types/hub";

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
  phoneScreenshots?: readonly HubPhoneScreenshot[];
}

export const DestinationScenePreview = ({
  scene,
  previewImage,
  phoneScreenshots,
}: DestinationScenePreviewProps) => {
  switch (scene) {
    case "idea-board":
      return previewImage ? (
        <ErrorBoundary>
          <IdeaBoardViewer image={previewImage} />
        </ErrorBoundary>
      ) : null;
    case "sitestories":
      return <SiteStoriesShowcase screenshots={phoneScreenshots} />;
    case "tools":
      return <ToolsPaletteScene />;
    case "learn":
      return <LearnStackScene />;
  }
};
