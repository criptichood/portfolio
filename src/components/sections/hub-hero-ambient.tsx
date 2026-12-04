"use client";

import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface RibbonConfig {
  index: number;
  phase: number;
  speed: number;
  amplitude: number;
  frequency: number;
  yOffsetRatio: number;
  lineWidth: number;
  opacityScale: number;
}

// Distributed into three zones:
// - Upper band (below header, above headline): 0.16, 0.22, 0.28
// - Quiet center band (behind text, very subtle): 0.46, 0.57
// - Lower band (below CTAs, above scroll cue): 0.72, 0.79, 0.85
const RIBBON_SPECS: readonly {
  yOffsetRatio: number;
  amplitude: number;
  opacityScale: number;
  lineWidth: number;
}[] = [
  { yOffsetRatio: 0.16, amplitude: 20, opacityScale: 1.0, lineWidth: 1.35 },
  { yOffsetRatio: 0.22, amplitude: 26, opacityScale: 1.15, lineWidth: 1.5 },
  { yOffsetRatio: 0.28, amplitude: 22, opacityScale: 0.9, lineWidth: 1.2 },
  { yOffsetRatio: 0.46, amplitude: 24, opacityScale: 0.34, lineWidth: 1.0 },
  { yOffsetRatio: 0.57, amplitude: 24, opacityScale: 0.32, lineWidth: 1.0 },
  { yOffsetRatio: 0.72, amplitude: 24, opacityScale: 0.95, lineWidth: 1.25 },
  { yOffsetRatio: 0.79, amplitude: 28, opacityScale: 1.15, lineWidth: 1.5 },
  { yOffsetRatio: 0.85, amplitude: 20, opacityScale: 0.95, lineWidth: 1.3 },
];

const createRibbons = (): RibbonConfig[] =>
  RIBBON_SPECS.map((spec, index) => ({
    index,
    phase: index * 0.65,
    speed: 0.42 + (index % 4) * 0.08,
    amplitude: spec.amplitude,
    frequency: 0.0022 + (index % 3) * 0.00035,
    yOffsetRatio: spec.yOffsetRatio,
    lineWidth: spec.lineWidth,
    opacityScale: spec.opacityScale,
  }));

export const HubHeroAmbient = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ribbons = createRibbons();
    const ripples: Ripple[] = [];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId = 0;
    let isDark = document.documentElement.classList.contains("dark");

    const pointer = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      vx: 0,
      vy: 0,
      active: false,
      lastRippleX: -999,
      lastRippleY: -999,
      lastRippleAt: 0,
    };

    const resize = (force = false) => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.floor(rect.width));
      const nextHeight = Math.max(1, Math.floor(rect.height));

      // Ignore minor vertical viewport jitter from iOS Safari address bar collapsing/expanding
      if (!force && nextWidth === width && Math.abs(nextHeight - height) < 90) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!pointer.active) {
        pointer.x = width * 0.55;
        pointer.y = height * 0.55;
        pointer.targetX = pointer.x;
        pointer.targetY = pointer.y;
      }
    };

    const spawnRipple = (x: number, y: number, strong = false) => {
      if (ripples.length > 14) {
        ripples.shift();
      }
      ripples.push({
        x,
        y,
        radius: strong ? 10 : 6,
        maxRadius: strong ? 150 : 95,
        alpha: strong ? (isDark ? 0.32 : 0.24) : isDark ? 0.2 : 0.16,
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        pointer.active = false;
        return;
      }

      pointer.targetX = x;
      pointer.targetY = y;
      pointer.active = true;

      const now = performance.now();
      const dist = Math.hypot(x - pointer.lastRippleX, y - pointer.lastRippleY);
      if (dist > 46 && now - pointer.lastRippleAt > 75) {
        spawnRipple(x, y, false);
        pointer.lastRippleX = x;
        pointer.lastRippleY = y;
        pointer.lastRippleAt = now;
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        spawnRipple(x, y, true);
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      const rect = container.getBoundingClientRect();
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        pointer.targetX = x;
        pointer.targetY = y;
        pointer.active = true;
        spawnRipple(x, y, true);
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (prefersReducedMotion) {
        drawFrame(0);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer interpolation
      const prevX = pointer.x;
      const prevY = pointer.y;
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      pointer.vx = pointer.x - prevX;
      pointer.vy = pointer.y - prevY;

      const steps = width < 640 ? 48 : 88;
      const sliceWidth = width / (steps - 1);
      const influenceRadius = Math.min(340, width * 0.34);

      // Restrain top/bottom bounds so waves stay clear of the sticky header and bottom edge
      const headerSafeTop = Math.max(84, height * 0.11);
      const bottomSafeMax = height - Math.max(48, height * 0.07);

      // Draw fluid water ribbons
      for (const ribbon of ribbons) {
        ctx.beginPath();
        const baseY = Math.max(
          headerSafeTop + 12,
          Math.min(bottomSafeMax - 12, height * ribbon.yOffsetRatio)
        );
        const scaledAmp = width < 640 ? ribbon.amplitude * 0.72 : ribbon.amplitude;

        for (let i = 0; i < steps; i++) {
          const x = i * sliceWidth;

          const primaryWave =
            Math.sin(x * ribbon.frequency + time * ribbon.speed + ribbon.phase) *
            scaledAmp;
          const secondaryWave =
            Math.cos(
              x * (ribbon.frequency * 1.65) -
                time * (ribbon.speed * 0.65) +
                ribbon.index
            ) *
            (scaledAmp * 0.42);

          let y = baseY + primaryWave + secondaryWave;

          // Tactile water-displacement curve when cursor passes near a ribbon
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);

            if (dist < influenceRadius) {
              const falloff = Math.pow(1 - dist / influenceRadius, 2);
              const pushDirection = dy >= 0 ? 1 : -1;
              const speedBoost = Math.min(
                1.5,
                0.65 + Math.hypot(pointer.vx, pointer.vy) * 0.05
              );
              y += pushDirection * falloff * 32 * speedBoost;
            }
          }

          // Subtle ripple disturbance on the ribbon
          for (const ripple of ripples) {
            const distToRipple = Math.hypot(x - ripple.x, y - ripple.y);
            const band = Math.abs(distToRipple - ripple.radius);
            if (band < 28) {
              const wavePull = (1 - band / 28) * ripple.alpha * 20;
              y += Math.sin((distToRipple - ripple.radius) * 0.16) * wavePull;
            }
          }

          // Keep every point cleanly below the header and above the bottom edge
          y = Math.max(headerSafeTop, Math.min(bottomSafeMax, y));

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const hue = 228 + (ribbon.index % 4) * 5;
        const lightness = isDark ? 66 : 48;
        const baseAlpha = (isDark ? 0.19 : 0.16) * ribbon.opacityScale;

        const gradient = ctx.createLinearGradient(0, baseY, width, baseY);
        gradient.addColorStop(0, `hsla(${hue}, 62%, ${lightness}%, 0)`);
        gradient.addColorStop(0.14, `hsla(${hue}, 62%, ${lightness}%, ${baseAlpha})`);
        gradient.addColorStop(
          0.52,
          `hsla(${hue + 6}, 68%, ${lightness}%, ${baseAlpha * 1.25})`
        );
        gradient.addColorStop(0.86, `hsla(${hue}, 62%, ${lightness}%, ${baseAlpha})`);
        gradient.addColorStop(1, `hsla(${hue}, 62%, ${lightness}%, 0)`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = ribbon.lineWidth;
        ctx.stroke();
      }

      // Draw expanding water-surface ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        ripple.radius += 1.65;
        ripple.alpha *= 0.968;

        if (ripple.radius >= ripple.maxRadius || ripple.alpha < 0.008) {
          ripples.splice(i, 1);
          continue;
        }

        const lightness = isDark ? 68 : 48;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(231, 60%, ${lightness}%, ${ripple.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const resizeObserver = new ResizeObserver(() => resize(false));
    resizeObserver.observe(container);
    resize(true);

    if (prefersReducedMotion) {
      drawFrame(0);
      return () => {
        resizeObserver.disconnect();
        themeObserver.disconnect();
      };
    }

    let time = 0;
    let isVisible = !document.hidden;

    const loop = () => {
      if (!isVisible) return;
      time += 0.012;
      drawFrame(time);
      animationFrameId = window.requestAnimationFrame(loop);
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = window.requestAnimationFrame(loop);
      } else {
        window.cancelAnimationFrame(animationFrameId);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (isVisible) {
      animationFrameId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
};
