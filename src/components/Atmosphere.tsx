import { useEffect, useRef } from "react";

interface ImperialBackdropProps {
  reducedEffects: boolean;
  paused?: boolean;
}

interface Ember {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  phase: number;
  alpha: number;
  kind: 0 | 1;
}

export function ImperialBackdrop({
  reducedEffects,
  paused = false,
}: ImperialBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Pre-render two cached 36x36 orb sprites once (zero per-frame gradient allocations)
    const makeOrbSprite = (
      inner: string,
      mid: string,
      outer: string
    ): HTMLCanvasElement => {
      const sprite = document.createElement("canvas");
      sprite.width = 36;
      sprite.height = 36;
      const sCtx = sprite.getContext("2d");
      if (sCtx) {
        const grad = sCtx.createRadialGradient(18, 18, 1, 18, 18, 18);
        grad.addColorStop(0, inner);
        grad.addColorStop(0.32, mid);
        grad.addColorStop(0.7, outer);
        grad.addColorStop(1, "rgba(184, 29, 58, 0)");
        sCtx.fillStyle = grad;
        sCtx.fillRect(0, 0, 36, 36);
      }
      return sprite;
    };

    const goldSprite = makeOrbSprite(
      "rgba(255, 240, 214, 1)",
      "rgba(232, 168, 114, 0.76)",
      "rgba(184, 29, 58, 0.16)"
    );
    const amberCrimsonSprite = makeOrbSprite(
      "rgba(250, 212, 174, 0.94)",
      "rgba(214, 134, 86, 0.62)",
      "rgba(153, 20, 46, 0.22)"
    );

    // Half-resolution canvas keeps soft glowing orbs silky smooth with minimal GPU fillrate
    const SCALE = 0.5;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let embers: Ember[] = [];

    const createEmbers = () => {
      const count = width >= 1024 ? 36 : 18;
      embers = Array.from({ length: count }, (_, idx) => {
        const seed = (idx + 1) * 1.61803398875;
        // Depth tiers: distant motes, mid candlelit orbs, and occasional large soft bokeh orbs
        const tier = idx % 6 === 0 ? "large" : idx % 3 === 0 ? "mid" : "small";
        const size =
          tier === "large"
            ? 24 + ((idx * 5) % 12)
            : tier === "mid"
            ? 14 + ((idx * 7) % 9)
            : 7 + ((idx * 5) % 7);
        const speedY =
          tier === "large"
            ? 0.14 + ((idx * 3) % 6) * 0.02
            : tier === "mid"
            ? 0.22 + ((idx * 7) % 8) * 0.028
            : 0.28 + ((idx * 11) % 9) * 0.032;
        const alpha =
          tier === "large"
            ? 0.18 + ((idx * 5) % 6) * 0.024
            : tier === "mid"
            ? 0.26 + ((idx * 7) % 8) * 0.026
            : 0.2 + ((idx * 11) % 8) * 0.028;

        return {
          x: ((seed * 317) % 1) * width,
          y: ((seed * 541) % 1) * height,
          size,
          speedY,
          driftX: 0.14 + ((idx * 5) % 8) * 0.024,
          phase: idx * 0.85,
          alpha,
          kind: idx % 3 === 0 ? 1 : 0,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * SCALE));
      canvas.height = Math.max(1, Math.round(height * SCALE));
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
      createEmbers();
    };

    resize();

    const drawFrame = (timeSec: number, advance: boolean) => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        if (advance) {
          e.y -= e.speedY;
          e.x += Math.sin(timeSec * 0.65 + e.phase) * e.driftX;
          if (e.y < -e.size - 12) {
            e.y = height + e.size + 10;
            e.x = ((e.x + width * 0.37) % width + width) % width;
          }
        }
        const flicker = advance
          ? 0.78 + 0.22 * Math.sin(timeSec * 1.25 + e.phase)
          : 1;
        ctx.globalAlpha = Math.min(0.5, e.alpha * flicker);
        const sprite = e.kind === 1 ? amberCrimsonSprite : goldSprite;
        ctx.drawImage(sprite, e.x - e.size / 2, e.y - e.size / 2, e.size, e.size);
      }
      ctx.globalAlpha = 1;
    };

    drawFrame(0, false);

    if (reducedEffects || paused) {
      window.addEventListener("resize", resize);
      return () => {
        window.removeEventListener("resize", resize);
      };
    }

    let rafId = 0;
    let lastDraw = 0;
    let isScrolling = false;
    let scrollTimer = 0;
    const FRAME_INTERVAL = 1000 / 30;

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const loop = (now: number) => {
      if (document.hidden || isScrolling) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(loop);
      if (now - lastDraw < FRAME_INTERVAL) return;
      lastDraw = now;
      drawFrame(now * 0.001, true);
    };

    const startLoop = () => {
      if (!rafId && !document.hidden && !isScrolling) {
        lastDraw = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const onScrollPause = () => {
      if (!isScrolling) {
        isScrolling = true;
        stopLoop();
      }
      if (scrollTimer) window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        isScrolling = false;
        startLoop();
      }, 180);
    };

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    startLoop();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScrollPause, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopLoop();
      if (scrollTimer) window.clearTimeout(scrollTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScrollPause);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reducedEffects, paused]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden no-print"
      style={{ contain: "strict" }}
    >
      {/* Static Multi-Stop Crimson Atmospheric Glow (Zero Per-Frame Full-Viewport Repaints) */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(60% 54% at 15% 10%, rgba(92, 11, 27, 0.24) 0%, rgba(92, 11, 27, 0.08) 40%, rgba(7, 4, 6, 0) 74%)",
            "radial-gradient(54% 48% at 86% 52%, rgba(125, 17, 38, 0.15) 0%, rgba(92, 11, 27, 0.05) 42%, rgba(7, 4, 6, 0) 74%)",
            "radial-gradient(50% 46% at 46% 96%, rgba(232, 168, 114, 0.06) 0%, rgba(92, 11, 27, 0.1) 36%, rgba(7, 4, 6, 0) 70%)",
          ].join(", "),
        }}
      />

      {/* Pre-rendered Low-Overdraw Ember Canvas */}
      <canvas
        ref={canvasRef}
        data-testid="ember-canvas"
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}

interface ImperialCursorProps {
  reducedEffects: boolean;
}

export function ImperialCursor({ reducedEffects }: ImperialCursorProps) {
  const coreRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedEffects) {
      document.documentElement.classList.remove("imperial-cursor-active");
      return;
    }

    const mediaQuery = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px)"
    );
    if (!mediaQuery.matches) {
      document.documentElement.classList.remove("imperial-cursor-active");
      return;
    }

    document.documentElement.classList.add("imperial-cursor-active");

    let targetX = -200;
    let targetY = -200;
    let haloX = -200;
    let haloY = -200;
    let visible = false;
    let mode: "default" | "interactive" | "inspect" = "default";
    let lastMode: "default" | "interactive" | "inspect" | "" = "";
    let lastVisible: boolean | null = null;
    let lastTarget: EventTarget | null = null;
    let pressed = false;
    let rafId = 0;
    let sleeping = true;

    const applyVisualState = () => {
      const core = coreRef.current;
      const halo = haloRef.current;
      const label = labelRef.current;
      const aura = auraRef.current;
      if (!core || !halo || !label || !aura) return;

      if (visible !== lastVisible || mode !== lastMode) {
        lastVisible = visible;
        lastMode = mode;
        const opacity = visible ? "1" : "0";
        aura.style.opacity = opacity;
        halo.style.opacity = opacity;

        if (mode === "inspect") {
          core.style.opacity = "0";
          halo.style.borderColor = "rgba(250, 212, 174, 0.85)";
          halo.style.backgroundColor = "rgba(92, 11, 27, 0.86)";
          label.style.opacity = "1";
        } else if (mode === "interactive") {
          core.style.opacity = opacity;
          halo.style.borderColor = "rgba(250, 212, 174, 0.82)";
          halo.style.backgroundColor = "rgba(232, 168, 114, 0.08)";
          label.style.opacity = "0";
        } else {
          core.style.opacity = opacity;
          halo.style.borderColor = "rgba(232, 168, 114, 0.58)";
          halo.style.backgroundColor = "transparent";
          label.style.opacity = "0";
        }
      }

      const pressScale = pressed ? 0.84 : 1;
      const modeScale =
        mode === "inspect" ? 1 : mode === "interactive" ? 0.61 : 0.45;
      const haloScale = (modeScale * pressScale).toFixed(3);

      core.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) rotate(45deg) scale(${pressScale})`;
      halo.style.transform = `translate3d(${haloX.toFixed(1)}px, ${haloY.toFixed(1)}px, 0) scale(${haloScale})`;
      aura.style.transform = `translate3d(${haloX.toFixed(1)}px, ${haloY.toFixed(1)}px, 0)`;
    };

    const tick = () => {
      const dx = targetX - haloX;
      const dy = targetY - haloY;
      haloX += dx * 0.24;
      haloY += dy * 0.24;

      applyVisualState();

      if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) {
        haloX = targetX;
        haloY = targetY;
        applyVisualState();
        sleeping = true;
        rafId = 0;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const wake = () => {
      if (sleeping) {
        sleeping = false;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const detectMode = (target: EventTarget | null) => {
      if (target === lastTarget) return;
      lastTarget = target;
      if (!(target instanceof Element)) {
        mode = "default";
        return;
      }
      if (target.closest('[data-cursor="inspect"]')) {
        mode = "inspect";
      } else if (
        target.closest(
          'a, button, input, textarea, select, [role="tab"], [role="button"]'
        )
      ) {
        mode = "interactive";
      } else {
        mode = "default";
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        haloX = targetX;
        haloY = targetY;
        visible = true;
      }
      detectMode(e.target);
      wake();
    };

    const onMouseDown = () => {
      pressed = true;
      wake();
    };

    const onMouseUp = () => {
      pressed = false;
      wake();
    };

    const onMouseLeave = () => {
      visible = false;
      lastTarget = null;
      applyVisualState();
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.documentElement.classList.remove("imperial-cursor-active");
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [reducedEffects]);

  if (reducedEffects) return null;

  return (
    <div
      aria-hidden="true"
      className="imperial-cursor-layer fixed inset-0 z-[110] pointer-events-none hidden lg:block no-print"
      style={{ contain: "strict" }}
    >
      {/* Blur-free 180x180px Candlelight Aura */}
      <div
        ref={auraRef}
        className="fixed top-0 left-0 w-[180px] h-[180px] -ml-[90px] -mt-[90px] rounded-full opacity-0 transition-opacity duration-200"
        style={{
          background:
            "radial-gradient(circle at center, rgba(232, 168, 114, 0.1) 0%, rgba(125, 17, 38, 0.09) 38%, rgba(7, 4, 6, 0) 70%)",
          willChange: "transform",
        }}
      />

      {/* Trailing Filigree Halo / Crimson INSPECT Ring (fixed 76x76px, GPU scale-only) */}
      <div
        ref={haloRef}
        className="fixed top-0 left-0 w-[76px] h-[76px] -ml-[38px] -mt-[38px] rounded-full border-[1.5px] border-[#E8A872]/60 flex items-center justify-center opacity-0"
        style={{
          transition:
            "background-color 160ms ease, border-color 160ms ease, opacity 160ms ease",
          willChange: "transform",
        }}
      >
        <span
          ref={labelRef}
          className="font-mono-meta text-[9px] tracking-[0.22em] text-[#FAD4AE] uppercase opacity-0 transition-opacity duration-150"
        >
          INSPECT
        </span>
      </div>

      {/* Glowing Gold Diamond Core (8x8px rotated 45deg) */}
      <div
        ref={coreRef}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 bg-[#FAD4AE] opacity-0"
        style={{
          boxShadow: "0 0 10px rgba(250, 212, 174, 0.75)",
          willChange: "transform",
        }}
      />
    </div>
  );
}
