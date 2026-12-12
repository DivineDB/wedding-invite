'use client';

import { useEffect, useRef } from 'react';
import type { SvgThemeId } from '../data/invitesData';

interface SvgMotionArtProps {
  theme: SvgThemeId;
  active: boolean;
  accentColor: string;
}

function quinticSmoothstep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * x * (x * (x * 6 - 15) + 10);
}

/**
 * Animated geometric SVG motion-art overlay for the jewel-case cover.
 * Runs a 5s continuous cycle when active, damps smoothly back to 0 over 420ms
 * when deactivated, and pauses on IntersectionObserver off-screen or hidden tab.
 */
export function SvgMotionArt({ theme, active }: SvgMotionArtProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const stateRef = useRef({
    active,
    amplitude: active ? 1 : 0,
    dampStartTime: 0,
    dampFrom: active ? 1 : 0,
    cycleTime: 0,
    isVisible: true,
    isTabVisible: typeof document !== 'undefined' ? !document.hidden : true,
  });

  useEffect(() => {
    const s = stateRef.current;
    if (s.active !== active) {
      s.active = active;
      if (!active) {
        s.dampStartTime = performance.now();
        s.dampFrom = s.amplitude;
      }
    }
  }, [active]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const s = stateRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        s.isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(svg);

    const onVisibilityChange = () => {
      s.isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!reduced && s.isVisible && s.isTabVisible) {
        if (s.active) {
          s.amplitude = Math.min(1, s.amplitude + dt / 0.35);
          s.cycleTime = (s.cycleTime + dt) % 5;
        } else if (s.amplitude > 0) {
          const dampElapsed = now - s.dampStartTime;
          const dampT = Math.min(1, dampElapsed / 420);
          s.amplitude = s.dampFrom * (1 - quinticSmoothstep(dampT));
        }

        const rawPhase = s.cycleTime / 5; // 0..1 over 5s
        // Ping-pong quintic smoothstep for organic breathing motion
        const pingPong = rawPhase < 0.5 ? rawPhase * 2 : (1 - rawPhase) * 2;
        const p = quinticSmoothstep(pingPong) * s.amplitude;
        const rot = rawPhase * 360 * s.amplitude;

        svg.style.setProperty('--svg-p', p.toFixed(4));
        svg.style.setProperty('--svg-rot', `${rot.toFixed(2)}deg`);
        svg.style.setProperty('--svg-amp', s.amplitude.toFixed(4));
      } else if (reduced) {
        svg.style.setProperty('--svg-p', '0');
        svg.style.setProperty('--svg-rot', '0deg');
        svg.style.setProperty('--svg-amp', '0');
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className={`edition-motion-svg edition-motion-svg--${theme}`}
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
    >
      {theme === 'botanical-arch' && (
        <g stroke="rgba(255,248,238,0.62)" strokeWidth="1.2">
          <path
            d="M110 340 V190 A90 90 0 0 1 290 190 V340"
            style={{
              transformOrigin: '200px 265px',
              transform: 'scale(calc(1 + var(--svg-p, 0) * 0.04))',
            }}
          />
          <path
            d="M140 340 V195 A60 60 0 0 1 260 195 V340"
            strokeDasharray="4 6"
            style={{
              transformOrigin: '200px 265px',
              transform: 'scale(calc(1 - var(--svg-p, 0) * 0.03))',
            }}
          />
          <path
            d="M200 100 C215 140 230 175 200 220 C170 175 185 140 200 100 Z"
            style={{
              transformOrigin: '200px 220px',
              transform: 'rotate(calc((var(--svg-p, 0) - 0.5) * 10deg))',
            }}
          />
        </g>
      )}

      {theme === 'sun-rings' && (
        <g stroke="rgba(255,252,240,0.6)">
          <circle
            cx="200"
            cy="200"
            r="68"
            strokeWidth="1.2"
            style={{
              transformOrigin: '200px 200px',
              transform: 'scale(calc(1 + var(--svg-p, 0) * 0.14))',
            }}
          />
          <circle
            cx="200"
            cy="200"
            r="104"
            strokeWidth="0.9"
            strokeDasharray="3 7"
            style={{
              transformOrigin: '200px 200px',
              transform: 'rotate(var(--svg-rot, 0deg))',
            }}
          />
          <circle
            cx="200"
            cy="200"
            r="138"
            strokeWidth="0.8"
            style={{
              transformOrigin: '200px 200px',
              transform: 'scale(calc(1 - var(--svg-p, 0) * 0.05))',
            }}
          />
        </g>
      )}

      {theme === 'horizon-beams' && (
        <g stroke="rgba(233,238,246,0.58)" strokeWidth="1.1">
          <line
            x1="40"
            y1="150"
            x2="360"
            y2="150"
            style={{ transform: 'translateY(calc(var(--svg-p, 0) * 18px))' }}
          />
          <line
            x1="40"
            y1="200"
            x2="360"
            y2="200"
            strokeDasharray="8 6"
            style={{ transform: 'translateX(calc((var(--svg-p, 0) - 0.5) * 24px))' }}
          />
          <line
            x1="40"
            y1="250"
            x2="360"
            y2="250"
            style={{ transform: 'translateY(calc(var(--svg-p, 0) * -18px))' }}
          />
        </g>
      )}

      {theme === 'architectural-frame' && (
        <g stroke="rgba(244,242,235,0.62)" strokeWidth="1.2">
          <rect
            x="84"
            y="84"
            width="232"
            height="232"
            style={{
              transformOrigin: '200px 200px',
              transform: 'scale(calc(1 - var(--svg-p, 0) * 0.06))',
            }}
          />
          <rect
            x="120"
            y="120"
            width="160"
            height="160"
            style={{
              transformOrigin: '200px 200px',
              transform: 'rotate(calc(var(--svg-p, 0) * 12deg))',
            }}
          />
          <line x1="200" y1="60" x2="200" y2="340" strokeOpacity="0.4" />
        </g>
      )}

      {theme === 'orbital-crescent' && (
        <g stroke="rgba(253,243,231,0.62)" strokeWidth="1.2">
          <circle cx="200" cy="200" r="96" strokeOpacity="0.45" />
          <path
            d="M200 104 A96 96 0 0 1 200 296 A72 96 0 0 0 200 104 Z"
            fill="rgba(253,243,231,0.1)"
            style={{
              transformOrigin: '200px 200px',
              transform: 'rotate(var(--svg-rot, 0deg))',
            }}
          />
        </g>
      )}

      {theme === 'coastal-waves' && (
        <g stroke="rgba(238,246,250,0.6)" strokeWidth="1.2">
          <path
            d="M40 175 Q120 140 200 175 T360 175"
            style={{ transform: 'translateY(calc(var(--svg-p, 0) * 14px))' }}
          />
          <path
            d="M40 215 Q120 180 200 215 T360 215"
            style={{ transform: 'translateY(calc(var(--svg-p, 0) * -12px))' }}
          />
          <path
            d="M40 255 Q120 220 200 255 T360 255"
            strokeOpacity="0.45"
            style={{ transform: 'translateY(calc(var(--svg-p, 0) * 10px))' }}
          />
        </g>
      )}

      {theme === 'kintsugi-lines' && (
        <g stroke="rgba(249,245,238,0.65)" strokeWidth="1.25">
          <path
            d="M65 110 L155 170 L185 245 L285 295"
            style={{
              strokeDasharray: 360,
              strokeDashoffset: 'calc(var(--svg-p, 0) * 48)',
            }}
          />
          <path
            d="M155 170 L245 125 L325 140"
            strokeOpacity="0.55"
            style={{
              transformOrigin: '155px 170px',
              transform: 'rotate(calc((var(--svg-p, 0) - 0.5) * 4deg))',
            }}
          />
        </g>
      )}

      {theme === 'starburst-grid' && (
        <g stroke="rgba(243,235,216,0.58)" strokeWidth="1">
          <g
            style={{
              transformOrigin: '200px 200px',
              transform: 'rotate(var(--svg-rot, 0deg))',
            }}
          >
            <line x1="200" y1="75" x2="200" y2="325" />
            <line x1="75" y1="200" x2="325" y2="200" />
            <line x1="112" y1="112" x2="288" y2="288" />
            <line x1="288" y1="112" x2="112" y2="288" />
          </g>
          <circle
            cx="200"
            cy="200"
            r="52"
            style={{
              transformOrigin: '200px 200px',
              transform: 'scale(calc(1 + var(--svg-p, 0) * 0.16))',
            }}
          />
        </g>
      )}
    </svg>
  );
}

