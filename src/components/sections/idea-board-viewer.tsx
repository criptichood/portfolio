"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import {
  Crosshair,
  Maximize2,
  Minimize2,
  Minus,
  Move,
  Plus,
  Scan,
} from "lucide-react";
import type { HubPreviewImage } from "@/types/hub";
import { cn } from "@/lib/utils";

interface ViewState {
  x: number;
  y: number;
  scale: number;
}

interface ContainerSize {
  width: number;
  height: number;
}

interface IdeaBoardViewerProps {
  image: HubPreviewImage;
}

const PAN_PADDING = 32;
const KEYBOARD_PAN_STEP = 72;
const ZOOM_STEP_FACTOR = 1.3;

const computeFitScale = (
  container: ContainerSize,
  imageWidth: number,
  imageHeight: number
): number => {
  if (container.width <= 0 || container.height <= 0) return 0.2;
  return Math.min(container.width / imageWidth, container.height / imageHeight);
};

const clampView = (
  view: ViewState,
  container: ContainerSize,
  imageWidth: number,
  imageHeight: number
): ViewState => {
  const fitScale = computeFitScale(container, imageWidth, imageHeight);
  const minScale = fitScale * 0.94;
  const maxScale = Math.max(1.4, fitScale * 6.5);
  const scale = Math.min(maxScale, Math.max(minScale, view.scale));

  const scaledWidth = imageWidth * scale;
  const scaledHeight = imageHeight * scale;

  let x: number;
  if (scaledWidth <= container.width) {
    x = (container.width - scaledWidth) / 2;
  } else {
    const minX = container.width - scaledWidth - PAN_PADDING;
    const maxX = PAN_PADDING;
    x = Math.min(maxX, Math.max(minX, view.x));
  }

  let y: number;
  if (scaledHeight <= container.height) {
    y = (container.height - scaledHeight) / 2;
  } else {
    const minY = container.height - scaledHeight - PAN_PADDING;
    const maxY = PAN_PADDING;
    y = Math.min(maxY, Math.max(minY, view.y));
  }

  return { x, y, scale };
};

const computeStartView = (
  container: ContainerSize,
  image: HubPreviewImage
): ViewState => {
  const fitScale = computeFitScale(container, image.width, image.height);
  const targetScale = Math.max(fitScale * 2.65, container.width / 1180);
  const focusX = image.initialFocus.x * image.width;
  const focusY = image.initialFocus.y * image.height;

  return clampView(
    {
      x: container.width * 0.46 - focusX * targetScale,
      y: container.height * 0.44 - focusY * targetScale,
      scale: targetScale,
    },
    container,
    image.width,
    image.height
  );
};

const computeFitView = (
  container: ContainerSize,
  image: HubPreviewImage
): ViewState => {
  const fitScale = computeFitScale(container, image.width, image.height) * 0.96;
  return clampView(
    {
      x: (container.width - image.width * fitScale) / 2,
      y: (container.height - image.height * fitScale) / 2,
      scale: fitScale,
    },
    container,
    image.width,
    image.height
  );
};

interface CanvasSurfaceProps {
  image: HubPreviewImage;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

const BoardCanvasSurface = ({
  image,
  isExpanded,
  onToggleExpand,
}: CanvasSurfaceProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchDistanceRef = useRef<number | null>(null);
  const hasInitializedRef = useRef(false);

  const [size, setSize] = useState<ContainerSize>({ width: 0, height: 0 });
  const [view, setView] = useState<ViewState>({ x: 0, y: 0, scale: 0.4 });
  const [isInteracting, setIsInteracting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [image.src]);

  const fitScale = computeFitScale(size, image.width, image.height);
  const zoomRatio = fitScale > 0 ? view.scale / fitScale : 1;

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateSize = (width: number, height: number) => {
      if (width <= 0 || height <= 0) return;
      const nextSize = { width, height };
      setSize(nextSize);
      setView((prev) => {
        if (!hasInitializedRef.current) {
          hasInitializedRef.current = true;
          return computeStartView(nextSize, image);
        }
        return clampView(prev, nextSize, image.width, image.height);
      });
    };

    const rect = node.getBoundingClientRect();
    updateSize(rect.width, rect.height);

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      updateSize(entry.contentRect.width, entry.contentRect.height);
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, [image]);

  const zoomAtPoint = useCallback(
    (factor: number, focalX: number, focalY: number) => {
      setView((prev) => {
        const nextScale = prev.scale * factor;
        const clamped = clampView(
          {
            x: focalX - (focalX - prev.x) * (nextScale / prev.scale),
            y: focalY - (focalY - prev.y) * (nextScale / prev.scale),
            scale: nextScale,
          },
          size,
          image.width,
          image.height
        );
        return clamped;
      });
    },
    [image.height, image.width, size]
  );

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const handleWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey && !isExpanded) {
        return;
      }
      event.preventDefault();
      const rect = node.getBoundingClientRect();
      const focalX = event.clientX - rect.left;
      const focalY = event.clientY - rect.top;
      const factor = event.deltaY < 0 ? 1.14 : 1 / 1.14;
      setIsInteracting(false);
      zoomAtPoint(factor, focalX, focalY);
    };

    node.addEventListener("wheel", handleWheel, { passive: false });
    return () => node.removeEventListener("wheel", handleWheel);
  }, [isExpanded, zoomAtPoint]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointersRef.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });
    setIsInteracting(true);

    if (pointersRef.current.size === 2) {
      const [p1, p2] = Array.from(pointersRef.current.values());
      pinchDistanceRef.current = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const prevPointer = pointersRef.current.get(event.pointerId);
    if (!prevPointer) return;

    const nextPointer = { x: event.clientX, y: event.clientY };

    if (pointersRef.current.size === 1) {
      const dx = nextPointer.x - prevPointer.x;
      const dy = nextPointer.y - prevPointer.y;
      pointersRef.current.set(event.pointerId, nextPointer);

      setView((prev) =>
        clampView(
          { x: prev.x + dx, y: prev.y + dy, scale: prev.scale },
          size,
          image.width,
          image.height
        )
      );
      return;
    }

    if (pointersRef.current.size === 2) {
      const prevPoints = Array.from(pointersRef.current.values());
      const prevMidX = (prevPoints[0].x + prevPoints[1].x) / 2;
      const prevMidY = (prevPoints[0].y + prevPoints[1].y) / 2;

      pointersRef.current.set(event.pointerId, nextPointer);
      const nextPoints = Array.from(pointersRef.current.values());
      const nextMidX = (nextPoints[0].x + nextPoints[1].x) / 2;
      const nextMidY = (nextPoints[0].y + nextPoints[1].y) / 2;
      const nextDistance = Math.hypot(
        nextPoints[1].x - nextPoints[0].x,
        nextPoints[1].y - nextPoints[0].y
      );

      const prevDistance = pinchDistanceRef.current;
      pinchDistanceRef.current = nextDistance;

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || !prevDistance || prevDistance <= 0) return;

      const factor = nextDistance / prevDistance;
      const focalX = nextMidX - rect.left;
      const focalY = nextMidY - rect.top;
      const panDx = nextMidX - prevMidX;
      const panDy = nextMidY - prevMidY;

      setView((prev) => {
        const nextScale = prev.scale * factor;
        return clampView(
          {
            x: focalX - (focalX - prev.x) * (nextScale / prev.scale) + panDx,
            y: focalY - (focalY - prev.y) * (nextScale / prev.scale) + panDy,
            scale: nextScale,
          },
          size,
          image.width,
          image.height
        );
      });
    }
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(event.pointerId);
    if (pointersRef.current.size < 2) {
      pinchDistanceRef.current = null;
    }
    if (pointersRef.current.size === 0) {
      setIsInteracting(false);
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleDoubleClick = (event: MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setIsInteracting(false);
    if (zoomRatio < 1.8) {
      zoomAtPoint(2, event.clientX - rect.left, event.clientY - rect.top);
    } else {
      setView(computeFitView(size, image));
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setIsInteracting(false);
      setView((prev) =>
        clampView(
          { ...prev, x: prev.x + KEYBOARD_PAN_STEP },
          size,
          image.width,
          image.height
        )
      );
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setIsInteracting(false);
      setView((prev) =>
        clampView(
          { ...prev, x: prev.x - KEYBOARD_PAN_STEP },
          size,
          image.width,
          image.height
        )
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsInteracting(false);
      setView((prev) =>
        clampView(
          { ...prev, y: prev.y + KEYBOARD_PAN_STEP },
          size,
          image.width,
          image.height
        )
      );
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsInteracting(false);
      setView((prev) =>
        clampView(
          { ...prev, y: prev.y - KEYBOARD_PAN_STEP },
          size,
          image.width,
          image.height
        )
      );
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      setIsInteracting(false);
      zoomAtPoint(ZOOM_STEP_FACTOR, size.width / 2, size.height / 2);
    } else if (event.key === "-") {
      event.preventDefault();
      setIsInteracting(false);
      zoomAtPoint(1 / ZOOM_STEP_FACTOR, size.width / 2, size.height / 2);
    } else if (event.key === "0") {
      event.preventDefault();
      setIsInteracting(false);
      setView(computeFitView(size, image));
    } else if (event.key.toLowerCase() === "r") {
      event.preventDefault();
      setIsInteracting(false);
      setView(computeStartView(size, image));
    }
  };

  const stopControlPropagation = (
    event: PointerEvent<HTMLButtonElement> | MouseEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
  };

  return (
    <div
      ref={containerRef}
      role="region"
      tabIndex={0}
      aria-label={`${image.caption}. Drag to pan or use controls to zoom.`}
      style={{ touchAction: "none" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onDoubleClick={handleDoubleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative w-full overflow-hidden select-none touch-none bg-[#1d1b18] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isExpanded
          ? "h-full rounded-none sm:rounded-2xl border border-white/15"
          : "h-full min-h-[340px] sm:min-h-[400px]",
        isInteracting ? "cursor-grabbing" : "cursor-grab"
      )}
    >
      {/* Pan & zoom layer */}
      <div
        className={cn(
          "absolute left-0 top-0 will-change-transform",
          !isInteracting &&
            "transition-transform duration-200 ease-out motion-reduce:transition-none"
        )}
        style={{
          transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
          transformOrigin: "0 0",
        }}
      >
        <img
          ref={imgRef}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          draggable={false}
          decoding="async"
          onLoad={() => {
            setIsLoaded(true);
            setHasError(false);
          }}
          onError={() => {
            setHasError(true);
            setIsLoaded(false);
          }}
          className={cn(
            "block max-w-none pointer-events-none select-none transition-opacity duration-300",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
        />
      </div>

      {!isLoaded && !hasError && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 font-label-mono text-[11px] text-white/75">
            Loading board...
          </span>
        </div>
      )}

      {hasError && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 text-center">
          <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-label-mono text-[11px] text-white/80">
            Could not load board preview.
          </span>
        </div>
      )}

      {/* Top-left caption pill */}
      <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-[#141311]/85 px-3 py-1 backdrop-blur-md">
        <Move className="h-3 w-3 text-amber-300/90" />
        <span className="font-label-mono text-[10.5px] text-white/85">
          {image.caption}
        </span>
      </div>

      {/* Bottom-left hint */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-10 hidden sm:flex items-center rounded-md border border-white/10 bg-[#141311]/80 px-2.5 py-1 font-label-mono text-[10px] text-white/65 backdrop-blur-md">
        Drag to pan · Double-click to zoom
      </div>

      {/* Bottom-right interactive controls */}
      <div
        onPointerDown={(event) => event.stopPropagation()}
        onDoubleClick={(event) => event.stopPropagation()}
        className="absolute bottom-3 right-3 z-10 flex items-center gap-1 rounded-lg border border-white/15 bg-[#141311]/90 p-1 text-white/90 shadow-lg backdrop-blur-md"
      >
        <button
          type="button"
          onPointerDown={stopControlPropagation}
          onClick={(event) => {
            stopControlPropagation(event);
            setIsInteracting(false);
            setView(computeStartView(size, image));
          }}
          title="Focus first node (R)"
          aria-label="Focus first node"
          className="inline-flex h-7 items-center gap-1 rounded-md px-2 font-label-mono text-[10.5px] text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Crosshair className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Start</span>
        </button>

        <button
          type="button"
          onPointerDown={stopControlPropagation}
          onClick={(event) => {
            stopControlPropagation(event);
            setIsInteracting(false);
            setView(computeFitView(size, image));
          }}
          title="Fit whole board (0)"
          aria-label="Fit whole board"
          className="inline-flex h-7 items-center gap-1 rounded-md px-2 font-label-mono text-[10.5px] text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Scan className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Fit</span>
        </button>

        <span className="mx-0.5 h-4 w-px bg-white/15" aria-hidden="true" />

        <button
          type="button"
          onPointerDown={stopControlPropagation}
          onClick={(event) => {
            stopControlPropagation(event);
            setIsInteracting(false);
            zoomAtPoint(1 / ZOOM_STEP_FACTOR, size.width / 2, size.height / 2);
          }}
          title="Zoom out (-)"
          aria-label="Zoom out"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-white/85 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>

        <span className="min-w-[42px] text-center font-label-mono text-[10.5px] tabular-nums text-white/75">
          {Math.round(zoomRatio * 100)}%
        </span>

        <button
          type="button"
          onPointerDown={stopControlPropagation}
          onClick={(event) => {
            stopControlPropagation(event);
            setIsInteracting(false);
            zoomAtPoint(ZOOM_STEP_FACTOR, size.width / 2, size.height / 2);
          }}
          title="Zoom in (+)"
          aria-label="Zoom in"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-white/85 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>

        <span className="mx-0.5 h-4 w-px bg-white/15" aria-hidden="true" />

        <button
          type="button"
          onPointerDown={stopControlPropagation}
          onClick={(event) => {
            stopControlPropagation(event);
            onToggleExpand();
          }}
          title={isExpanded ? "Exit fullscreen (Esc)" : "Expand board"}
          aria-label={isExpanded ? "Exit fullscreen" : "Expand board"}
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-white/85 transition-colors hover:bg-white/10 hover:text-white"
        >
          {isExpanded ? (
            <Minimize2 className="h-3.5 w-3.5" />
          ) : (
            <Maximize2 className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  );
};

export const IdeaBoardViewer = ({ image }: IdeaBoardViewerProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (!isExpanded) return;

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsExpanded(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isExpanded]);

  return (
    <>
      <BoardCanvasSurface
        image={image}
        isExpanded={false}
        onToggleExpand={() => setIsExpanded(true)}
      />

      {isExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={image.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-6 backdrop-blur-sm"
          onClick={() => setIsExpanded(false)}
        >
          <div
            className="h-full w-full max-w-7xl"
            onClick={(event) => event.stopPropagation()}
          >
            <BoardCanvasSurface
              image={image}
              isExpanded
              onToggleExpand={() => setIsExpanded(false)}
            />
          </div>
        </div>
      )}
    </>
  );
};
