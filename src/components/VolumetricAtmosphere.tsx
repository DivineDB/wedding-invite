"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Disc3 } from "lucide-react";

interface VolumetricAtmosphereProps {
  isPlaying: boolean;
  onToggleAudio: () => void;
  showAudioDisc: boolean;
}

interface DustMote {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  twinkleSpeed: number;
  twinklePhase: number;
  baseAlpha: number;
  color: string;
}

interface JasminePetal {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rotation: number;
  vr: number;
  flutterFreq: number;
  flutterPhase: number;
  alpha: number;
  fill: string;
  depth: number;
}

const GOLD_COLORS = ["#C59B27", "#E6C667", "#B8860B", "#D4AF37"];
const PETAL_COLORS = ["#FBF7EE", "#F6EFE2", "#F4DCD6", "#EED6CE"];

function createDustMotes(width: number, height: number): DustMote[] {
  return Array.from({ length: 18 }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 0.9 + Math.random() * 1.4,
    speedY: -(0.14 + Math.random() * 0.22),
    swayAmp: 0.18 + Math.random() * 0.35,
    swayFreq: 0.0007 + Math.random() * 0.0009,
    swayPhase: Math.random() * Math.PI * 2,
    twinkleSpeed: 0.0014 + Math.random() * 0.002,
    twinklePhase: Math.random() * Math.PI * 2,
    baseAlpha: 0.28 + Math.random() * 0.42,
    color: GOLD_COLORS[i % GOLD_COLORS.length],
  }));
}

function createJasminePetals(width: number, height: number): JasminePetal[] {
  return Array.from({ length: 4 }, (_, i) => ({
    x: (width / 4) * i + Math.random() * (width / 4),
    y: Math.random() * height,
    size: 11 + Math.random() * 6,
    vx: 0.16 + Math.random() * 0.18,
    vy: 0.12 + Math.random() * 0.15,
    rotation: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.006,
    flutterFreq: 0.001 + Math.random() * 0.0008,
    flutterPhase: Math.random() * Math.PI * 2,
    alpha: 0.38 + Math.random() * 0.2,
    fill: PETAL_COLORS[i % PETAL_COLORS.length],
    depth: 0.75 + Math.random() * 0.5,
  }));
}

function drawPetalShape(
  ctx: CanvasRenderingContext2D,
  size: number,
  fill: string,
  alpha: number
) {
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(
    size * 0.72,
    -size * 0.45,
    size * 0.62,
    size * 0.55,
    0,
    size * 0.85
  );
  ctx.bezierCurveTo(
    -size * 0.62,
    size * 0.55,
    -size * 0.72,
    -size * 0.45,
    0,
    -size
  );
  ctx.closePath();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = fill;
  ctx.fill();
}

export function VolumetricAtmosphere({
  isPlaying,
  onToggleAudio,
  showAudioDisc,
}: VolumetricAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const motes = createDustMotes(width, height);
    const petals = createJasminePetals(width, height);
    const supportsFilter = typeof ctx.filter === "string";

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollVelocity = Math.max(-28, Math.min(28, scrollVelocity + delta * 0.14));
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min(now - lastTime, 32) / 16.6667;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Background plane: 18 warm-gold dust motes drifting upward
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.y += m.speedY * dt;
        m.x += Math.sin(now * m.swayFreq + m.swayPhase) * m.swayAmp * dt;

        if (m.y < -12) {
          m.y = height + 12;
          m.x = Math.random() * width;
        }
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;

        const twinkle =
          0.45 + 0.55 * Math.sin(now * m.twinkleSpeed + m.twinklePhase);

        ctx.save();
        ctx.globalAlpha = m.baseAlpha * twinkle;
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Smoothly decay scroll velocity
      scrollVelocity *= Math.pow(0.92, dt);

      // Foreground plane: 4 soft blurred ivory-and-blush jasmine petals
      ctx.save();
      if (supportsFilter) {
        ctx.filter = "blur(2.5px)";
      }

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        const flutter = Math.sin(now * p.flutterFreq + p.flutterPhase);

        p.x += (p.vx + flutter * 0.16) * dt;
        p.y += (p.vy - scrollVelocity * 0.08 * p.depth) * dt;
        p.rotation += (p.vr + scrollVelocity * 0.0005) * dt;

        if (p.x > width + 40) p.x = -40;
        if (p.x < -40) p.x = width + 40;
        if (p.y > height + 40) {
          p.y = -40;
          p.x = Math.random() * width;
        }
        if (p.y < -40) {
          p.y = height + 40;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (supportsFilter) {
          drawPetalShape(ctx, p.size, p.fill, p.alpha);
        } else {
          // Soft multi-pass fallback when ctx.filter is unavailable
          drawPetalShape(ctx, p.size * 1.25, p.fill, p.alpha * 0.28);
          drawPetalShape(ctx, p.size, p.fill, p.alpha * 0.55);
        }

        ctx.restore();
      }

      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30"
      />

      <AnimatePresence>
        {showAudioDisc && (
          <motion.button
            type="button"
            onClick={onToggleAudio}
            aria-label={isPlaying ? "Pause ambient music" : "Play ambient music"}
            aria-pressed={isPlaying}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 right-5 z-40 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#7A281D]/30 bg-[#F6EFE2]/80 text-[#7A281D] shadow-sm backdrop-blur-sm transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A281D]"
          >
            <span
              className="flex h-full w-full items-center justify-center"
              style={{
                animation: "spin 14s linear infinite",
                animationPlayState: isPlaying ? "running" : "paused",
              }}
            >
              <Disc3
                className={`h-4 w-4 transition-opacity duration-300 ${
                  isPlaying ? "opacity-90" : "opacity-50"
                }`}
                strokeWidth={1.6}
              />
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
