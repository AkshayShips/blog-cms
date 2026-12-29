"use client";
// Biscuit (dog) and Miso (cat): original flat-style SVG mascots.
// - Idle: breathing, blinking and an occasional ear twitch (CSS, see globals.css).
// - Eyes follow the pointer on devices with a mouse (skipped for reduced motion).
// - Poses: idle, wave (greeting), sleep (empty states), alert (warnings and errors).
// Decorative: always aria-hidden, so put the real message in text next to it.
import { useEffect, useRef } from "react";

export type Pose = "idle" | "wave" | "sleep" | "alert";

const INK = "#10201a";

function useEyeTracking(ref: React.RefObject<SVGSVGElement | null>, enabled: boolean) {
  useEffect(() => {
    const svg = ref.current;
    if (!svg || !enabled) return;
    const ok = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    if (!ok) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = svg.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 300) * 5;
        svg.style.setProperty("--ex", `${(dx / d) * k}px`);
        svg.style.setProperty("--ey", `${(dy / d) * k * 0.8}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [ref, enabled]);
}

const track = { transform: "translate(var(--ex, 0px), var(--ey, 0px))" } as const;

function Zzz() {
  return (
    <g fill="var(--accent)" fontFamily="var(--font-bricolage), sans-serif" fontWeight="700">
      <text className="m-z" x="176" y="70" fontSize="22">z</text>
      <text className="m-z" x="196" y="48" fontSize="16" style={{ animationDelay: "1s" }}>z</text>
    </g>
  );
}

type Props = { pose?: Pose; className?: string; look?: [number, number] };
const gaze = (look?: [number, number]) =>
  look ? ({ "--ex": `${look[0]}px`, "--ey": `${look[1]}px` } as React.CSSProperties) : undefined;

export function Biscuit({ pose = "idle", className, look }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  useEyeTracking(ref, pose !== "sleep");
  const awake = pose !== "sleep";
  const r = pose === "alert" ? 9 : 7;
  return (
    <svg ref={ref} style={gaze(look)} viewBox="0 0 240 230" className={className} aria-hidden="true" focusable="false">
      <g className="m-breathe">
        {/* shoulders */}
        <ellipse cx="120" cy="214" rx="80" ry="54" fill="#f6b84b" />
        <ellipse cx="120" cy="222" rx="34" ry="40" fill="#fff1d6" />
        {/* ears */}
        <g className="m-ear" style={{ transformOrigin: "74px 78px" }}>
          <path d="M72 74C44 70 26 108 36 142C54 148 70 124 76 96Z" fill="#d98e2b" />
        </g>
        <g className="m-ear" style={{ transformOrigin: "166px 78px", animationDelay: "0.4s" }}>
          <path d="M168 74C196 70 214 108 204 142C186 148 170 124 164 96Z" fill="#d98e2b" />
        </g>
        {/* head */}
        <ellipse cx="120" cy="112" rx="64" ry="57" fill="#f6b84b" />
        <ellipse cx="94" cy="100" rx="22" ry="21" fill="#e39a2f" />
        <ellipse cx="120" cy="138" rx="33" ry="25" fill="#fff1d6" />
        <ellipse cx="73" cy="130" rx="9" ry="6" fill="#ff9e8a" opacity=".5" />
        <ellipse cx="167" cy="130" rx="9" ry="6" fill="#ff9e8a" opacity=".5" />
        {/* eyes */}
        {awake ? (
          <g className="m-blink">
            <g style={track}>
              <circle cx="96" cy="104" r={r} fill={INK} />
              <circle cx="144" cy="104" r={r} fill={INK} />
              <circle cx="98.5" cy="101.5" r="2.5" fill="#fff" />
              <circle cx="146.5" cy="101.5" r="2.5" fill="#fff" />
            </g>
          </g>
        ) : (
          <g fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round">
            <path d="M86 106Q96 114 106 106" />
            <path d="M134 106Q144 114 154 106" />
          </g>
        )}
        {pose === "alert" && (
          <g stroke={INK} strokeWidth="3.5" strokeLinecap="round">
            <path d="M84 95L106 87" />
            <path d="M156 95L134 87" />
          </g>
        )}
        {/* nose and mouth */}
        <ellipse cx="120" cy="127" rx="10" ry="7" fill={INK} />
        <ellipse cx="117" cy="125" rx="3" ry="1.8" fill="#fff" opacity=".6" />
        {(pose === "wave" || pose === "idle") && <ellipse cx="120" cy="150" rx="8" ry="9" fill="#ff8fa3" />}
        <path d="M120 134V141M120 141C113 150 104 148 101 142M120 141C127 150 136 148 139 142" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        {/* paws */}
        <ellipse cx="76" cy="214" rx="24" ry="16" fill="#fff1d6" />
        {pose === "wave" ? (
          <g className="m-wave">
            <ellipse cx="190" cy="150" rx="17" ry="24" fill="#fff1d6" />
            <path d="M184 140v8M192 140v8" stroke="#d98e2b" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        ) : (
          <ellipse cx="164" cy="214" rx="24" ry="16" fill="#fff1d6" />
        )}
      </g>
      {pose === "sleep" && <Zzz />}
    </svg>
  );
}

export function Miso({ pose = "idle", className, look }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  useEyeTracking(ref, pose !== "sleep");
  const awake = pose !== "sleep";
  return (
    <svg ref={ref} style={gaze(look)} viewBox="0 0 240 230" className={className} aria-hidden="true" focusable="false">
      <g className="m-breathe">
        <ellipse cx="120" cy="214" rx="78" ry="54" fill="#9fb2c3" />
        <ellipse cx="120" cy="224" rx="30" ry="36" fill="#e3ebf2" />
        {/* ears */}
        <g className="m-ear" style={{ transformOrigin: "84px 78px" }}>
          <path d="M64 92L56 30Q56 24 62 27L112 58Z" fill="#9fb2c3" />
          <path d="M71 80L67 48L98 66Z" fill="#ff9eb5" />
        </g>
        <g className="m-ear" style={{ transformOrigin: "156px 78px", animationDelay: "0.6s" }}>
          <path d="M176 92L184 30Q184 24 178 27L128 58Z" fill="#9fb2c3" />
          <path d="M169 80L173 48L142 66Z" fill="#ff9eb5" />
        </g>
        {/* head */}
        <ellipse cx="120" cy="118" rx="66" ry="55" fill="#9fb2c3" />
        <path d="M120 66V82M104 68L107 82M136 68L133 82" stroke="#e3ebf2" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="120" cy="140" rx="28" ry="19" fill="#e3ebf2" />
        {/* eyes */}
        {awake ? (
          <g className="m-blink">
            <ellipse cx="92" cy="110" rx="13" ry="14" fill="#ffe08a" />
            <ellipse cx="148" cy="110" rx="13" ry="14" fill="#ffe08a" />
            <g style={track}>
              <ellipse cx="92" cy="110" rx={pose === "alert" ? 7 : 4.5} ry="10" fill="#10201a" />
              <ellipse cx="148" cy="110" rx={pose === "alert" ? 7 : 4.5} ry="10" fill="#10201a" />
              <circle cx="94" cy="105" r="2.2" fill="#fff" />
              <circle cx="150" cy="105" r="2.2" fill="#fff" />
            </g>
          </g>
        ) : (
          <g fill="none" stroke="#ffe08a" strokeWidth="3.5" strokeLinecap="round">
            <path d="M80 112Q92 121 104 112" />
            <path d="M136 112Q148 121 160 112" />
          </g>
        )}
        {/* nose, mouth, whiskers */}
        <path d="M113 130H127L120 138Z" fill="#ff9eb5" />
        <path d="M120 138C120 146 111 149 106 144M120 138C120 146 129 149 134 144" fill="none" stroke="#6f879a" strokeWidth="2.5" strokeLinecap="round" />
        <g stroke="#6f879a" strokeWidth="2" strokeLinecap="round">
          <path d="M82 140L38 132M82 148L40 154" />
          <path d="M158 140L202 132M158 148L200 154" />
        </g>
        {/* paws */}
        <ellipse cx="78" cy="214" rx="22" ry="15" fill="#e3ebf2" />
        {pose === "wave" ? (
          <g className="m-wave">
            <ellipse cx="188" cy="152" rx="16" ry="23" fill="#e3ebf2" />
            <path d="M182 142v8M190 142v8" stroke="#9fb2c3" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        ) : (
          <ellipse cx="162" cy="214" rx="22" ry="15" fill="#e3ebf2" />
        )}
      </g>
      {pose === "sleep" && <Zzz />}
    </svg>
  );
}
