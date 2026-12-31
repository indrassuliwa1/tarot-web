"use client";

import { useEffect } from "react";

/** Bintang kecil terukir — posisi deterministik (SSR-safe). */
function ornaments(): Array<{ x: number; y: number; s: number; o: number }> {
  // pola tetap, gak pakai Math.random biar gak hydration mismatch
  return [
    { x: 12, y: 22, s: 7, o: 0.5 },
    { x: 82, y: 30, s: 5, o: 0.4 },
    { x: 6, y: 58, s: 5, o: 0.35 },
    { x: 90, y: 66, s: 8, o: 0.45 },
    { x: 24, y: 82, s: 5, o: 0.3 },
    { x: 68, y: 90, s: 6, o: 0.35 },
  ];
}

/** Bintang kecil terukir. */
function StarCross({ s, o }: { s: number; o: number }) {
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 20 20"
      aria-hidden="true"
      style={{ opacity: o, width: s, height: s }}
    >
      <path
        d="M 10 1 L 11.6 8.4 L 19 10 L 11.6 11.6 L 10 19 L 8.4 11.6 L 1 10 L 8.4 8.4 Z"
        fill="#4c4130"
      />
    </svg>
  );
}

/**
 * Layer ambient bergaya séance: bulan terukir, kabut, ornamen bintang.
 * Parallax: CSS scroll-driven bila didukung; fallback rAF (transform-only);
 * prefers-reduced-motion = semua statis.
 */
export function Ambient() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cssDriven =
      typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()");

    if (reduced) {
      root.classList.add("no-jump");
      return;
    }
    if (cssDriven) {
      root.classList.add("css-scroll");
      return;
    }

    root.classList.add("js-parallax");
    let raf = 0;
    let updating = false;
    const update = () => {
      updating = false;
      root.style.setProperty("--sy", String(window.scrollY));
    };
    const onScroll = () => {
      if (updating) return;
      updating = true;
      raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* kabut jauh */}
      <div
        className="plx absolute -left-[10%] top-[8%] h-[70vh] w-[70vw] rounded-full"
        style={
          {
            background:
              "radial-gradient(closest-side, rgba(109,42,38,0.10), transparent)",
            filter: "blur(10px)",
            "--depth": 0.04,
            "--drift": "-120px",
          } as React.CSSProperties
        }
      />
      <div
        className="plx absolute -right-[12%] bottom-[-10%] h-[80vh] w-[60vw] rounded-full"
        style={
          {
            background:
              "radial-gradient(closest-side, rgba(76,65,48,0.14), transparent)",
            filter: "blur(14px)",
            "--depth": 0.06,
            "--drift": "-180px",
          } as React.CSSProperties
        }
      />

      {/* bulan terukir — garis koncentris (desktop aja, biar gak nutup teks di HP) */}
      <div
        className="plx absolute right-[6%] top-[6%] hidden md:block"
        style={{ "--depth": 0.025, "--drift": "-70px" } as React.CSSProperties}
      >
        <svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true">
          <g fill="none" stroke="#4c4130" strokeWidth="1">
            <circle cx="75" cy="75" r="58" strokeDasharray="2 5" opacity="0.35" />
            <path d="M 92 30 A 48 48 0 1 0 115 70 A 38 38 0 1 1 92 30 Z" fill="#4c4130" fillOpacity="0.14" />
            <path
              d="M 60 22 L 63 43 M 30 45 L 51 55 M 24 80 L 44 78 M 36 115 L 53 101 M 96 124 L 95 104 M 121 96 L 103 89 M 122 52 L 104 62"
              opacity="0.5"
            />
          </g>
        </svg>
      </div>

      {/* bintang terukir tersebar */}
      {ornaments().map((o, i) => (
        <div
          key={i}
          className="plx absolute"
          style={
            {
              left: `${o.x}%`,
              top: `${o.y}%`,
              "--depth": 0.03 + (i % 3) * 0.015,
              "--drift": `${-60 - (i % 3) * 40}px`,
            } as React.CSSProperties
          }
        >
          <StarCross {...o} />
        </div>
      ))}
    </div>
  );
}
