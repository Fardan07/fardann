"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useVelocity,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import {
  Mail,
  Maximize2,
  ArrowUpRight,
  GripHorizontal,
  User,
  Layers,
  FolderGit2,
  Award,
} from "lucide-react";
import {
  FaLinkedin,
  FaInstagram,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGithub,
  FaFigma,
  FaPhp,
  FaPython,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiMysql,
  SiLaravel,
} from "react-icons/si";
import Image from "next/image";

const PRELOADER_TARGET = "WELCOME";
const PRELOADER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/";

const HERO_GREETINGS = [
  "Halo, saya",
  "Hello, I'm",
  "Bonjour, je suis",
  "こんにちは、",
  "안녕하세요,",
  "Hola, soy",
  "Assalamu'alaikum,",
];

const MultilingualTypewriter = () => {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = HERO_GREETINGS[greetingIndex];
    let delay = isDeleting ? 42 : 75;

    if (!isDeleting && charCount === currentText.length) {
      delay = 1450;
    } else if (isDeleting && charCount === 0) {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentText.length) {
          setCharCount((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setIsDeleting(false);
          setGreetingIndex((idx) => (idx + 1) % HERO_GREETINGS.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, greetingIndex, isDeleting]);

  const displayedText = HERO_GREETINGS[greetingIndex].slice(0, charCount);

  return (
    <p
      aria-live="polite"
      className="min-h-[1.75rem] mb-2 flex items-center text-sm sm:text-base font-mono font-medium tracking-wide text-neutral-200"
    >
      <span>{displayedText}</span>
      <span
        aria-hidden="true"
        className="typewriter-cursor ml-0.5 text-[#ef4444] font-bold"
      >
        |
      </span>
    </p>
  );
};

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

const ScrollReveal = ({
  children,
  className,
  delay = 0,
  y = 28,
}: ScrollRevealProps) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: "some" }}
    transition={{
      duration: 0.6,
      delay,
      ease: [0.22, 1, 0.36, 1],
    }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Renders the monochrome portrait from `/fardantanpabackground.png` with exact
 * grayscale-from-white hair matting over the same crimson 3D perspective wireframe
 * room grid used inside the Lanyard ID Card — crisp hair strands, zero halo artifact,
 * crown framed tightly near the top edge, and full flannel-shirt half-chest composition.
 */
const AboutRedGridPortrait = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new window.Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      if (cancelled || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const W = 600;
      const H = 705;
      const srcW = img.naturalWidth || 1664;
      const srcH = img.naturalHeight || 2570;

      // Crop from y=84 (hair crown touches cleanly near top edge) down to ~y=2039
      // (full flannel half-chest composition, well above bottom-right corner mark)
      const scale = W / srcW;
      const cropY0 = 84;
      const srcCropH = Math.min(srcH - cropY0, H / scale);

      canvas.width = W;
      canvas.height = H;
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(img, 0, cropY0, srcW, srcCropH, 0, 0, W, H);

      const imgData = ctx.getImageData(0, 0, W, H);
      const buf = imgData.data;
      const gray = new Uint8Array(W * H);
      for (let i = 0; i < W * H; i++) {
        const pi = i * 4;
        gray[i] = Math.round(
          0.299 * buf[pi] + 0.587 * buf[pi + 1] + 0.114 * buf[pi + 2]
        );
      }

      // 1. BFS flood-fill exterior pure/near-white background from top, left, and right borders
      const bg = new Uint8Array(W * H);
      const queue = new Int32Array(W * H);
      let head = 0;
      let tail = 0;
      const enqueue = (idx: number) => {
        if (!bg[idx]) {
          bg[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < W; x++) {
        if (gray[x] >= 242) enqueue(x);
      }
      for (let y = 0; y < H; y++) {
        if (gray[y * W] >= 242) enqueue(y * W);
        if (gray[y * W + W - 1] >= 242) enqueue(y * W + W - 1);
      }

      while (head < tail) {
        const c = queue[head++];
        const cx = c % W;
        const cy = (c / W) | 0;
        if (cx > 0 && gray[c - 1] >= 240) enqueue(c - 1);
        if (cx + 1 < W && gray[c + 1] >= 240) enqueue(c + 1);
        if (cy > 0 && gray[c - W] >= 240) enqueue(c - W);
        if (cy + 1 < H && gray[c + W] >= 240) enqueue(c + W);
      }

      // 2. Compute inward distance (up to 36px) from exterior white background for hair strand matting
      const dist = new Uint8Array(W * H);
      dist.fill(255);
      head = 0;
      tail = 0;
      for (let i = 0; i < W * H; i++) {
        if (bg[i]) {
          dist[i] = 0;
          queue[tail++] = i;
        }
      }
      while (head < tail) {
        const c = queue[head++];
        const d = dist[c];
        if (d >= 36) continue;
        const cx = c % W;
        const cy = (c / W) | 0;
        if (cx > 0 && dist[c - 1] > d + 1) {
          dist[c - 1] = d + 1;
          queue[tail++] = c - 1;
        }
        if (cx + 1 < W && dist[c + 1] > d + 1) {
          dist[c + 1] = d + 1;
          queue[tail++] = c + 1;
        }
        if (cy > 0 && dist[c - W] > d + 1) {
          dist[c - W] = d + 1;
          queue[tail++] = c - W;
        }
        if (cy + 1 < H && dist[c + W] > d + 1) {
          dist[c + W] = d + 1;
          queue[tail++] = c + W;
        }
      }

      // 3. Apply exact monochrome-from-white matting (keeps face, ears, neck & flannel 100% solid)
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const idx = y * W + x;
          const pi = idx * 4;
          const gVal = gray[idx];

          // Protective ellipse covering forehead, temples, cheeks, nose & chin so skin stays 100% opaque
          const nx = (x - 300) / 154;
          const ny = (y - 300) / 148;
          const inFace = nx * nx + ny * ny < 1.0;

          let alpha = 1;
          let fg = gVal;

          if (bg[idx]) {
            alpha = gVal >= 252 ? 0 : Math.max(0, (252 - gVal) / 225);
            fg = 20;
          } else if (
            !inFace &&
            ((y < 218 && dist[idx] <= 36) || (y < 268 && dist[idx] <= 12))
          ) {
            // Hair crown & side-tufts zone: un-premultiply white pockets cleanly into crisp hair alpha
            if (gVal >= 205) {
              alpha = Math.max(0, (240 - gVal) / 185);
              fg = 22;
            } else if (gVal >= 85) {
              alpha = Math.max(0, Math.min(1, (244 - gVal) / 165));
              fg = Math.round(24 + (gVal - 85) * 0.22);
            }
          } else if (
            !inFace &&
            y < 335 &&
            (x < 165 || x > 435) &&
            dist[idx] <= 12 &&
            gVal >= 220
          ) {
            // Remove tiny trapped white gap above ear tips
            alpha = Math.max(0, (242 - gVal) / 110);
            fg = 35;
          } else if (dist[idx] <= 3 && gVal > 145) {
            // Soft 3px anti-alias on outer ear, neck, and flannel shoulder edge
            const rimAlpha = Math.max(0, Math.min(1, (245 - gVal) / 100));
            const weight = 1 - (dist[idx] - 1) / 3;
            alpha = rimAlpha * weight + (1 - weight);
            fg = Math.min(gVal, 155);
          }

          // Slight crisp editorial contrast boost to match the ID card portrait tone
          const contrasted = Math.max(
            0,
            Math.min(255, Math.round((fg - 128) * 1.06 + 128))
          );

          buf[pi] = contrasted;
          buf[pi + 1] = contrasted;
          buf[pi + 2] = contrasted;
          buf[pi + 3] = Math.round(Math.max(0, Math.min(1, alpha)) * 255);
        }
      }

      ctx.putImageData(imgData, 0, 0);
    };

    img.src = "/fardantanpabackground.png";
    return () => {
      cancelled = true;
    };
  }, []);

  // 3D Perspective Wireframe Room Grid coordinates matching `/profil-idcard/2.png`
  const backX0 = 86;
  const backX1 = 514;
  const backY0 = 88;
  const backY1 = 617;
  const wallDepthSteps = [0.16, 0.34, 0.54, 0.76, 1];
  const backCols = 10;
  const backRows = 12;

  return (
    <div className="relative aspect-[600/705] w-full overflow-hidden bg-[#f20000]">
      {/* Layer 0: Crimson 3D Perspective Wireframe Room Grid (Identical to Lanyard ID Card) */}
      <svg
        viewBox="0 0 600 705"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 z-0 w-full h-full pointer-events-none select-none"
      >
        <defs>
          <radialGradient id="aboutRedRoomBg" cx="50%" cy="46%" r="72%">
            <stop offset="0%" stopColor="#ff0b0b" />
            <stop offset="70%" stopColor="#eb0000" />
            <stop offset="100%" stopColor="#c90000" />
          </radialGradient>
        </defs>
        <rect width="600" height="705" fill="url(#aboutRedRoomBg)" />

        <g stroke="rgba(130, 0, 0, 0.45)" strokeWidth="1.25" fill="none">
          {/* Concentric 3D tunnel depth rectangles */}
          {wallDepthSteps.map((t, idx) => {
            const rx = backX0 * t;
            const ry = backY0 * t;
            const rw = 600 - rx * 2;
            const rh = 705 - ry * 2;
            return <rect key={`ring-${idx}`} x={rx} y={ry} width={rw} height={rh} />;
          })}

          {/* 4 corner perspective rays */}
          <line x1="0" y1="0" x2={backX0} y2={backY0} />
          <line x1="600" y1="0" x2={backX1} y2={backY0} />
          <line x1="0" y1="705" x2={backX0} y2={backY1} />
          <line x1="600" y1="705" x2={backX1} y2={backY1} />

          {/* Back wall vertical grid lines + top/bottom wall perspective extensions */}
          {Array.from({ length: backCols - 1 }, (_, i) => {
            const frac = (i + 1) / backCols;
            const bx = backX0 + (backX1 - backX0) * frac;
            const edgeX = 600 * frac;
            return (
              <g key={`col-${i}`}>
                <line x1={edgeX} y1="0" x2={bx} y2={backY0} />
                <line x1={bx} y1={backY0} x2={bx} y2={backY1} />
                <line x1={bx} y1={backY1} x2={edgeX} y2="705" />
              </g>
            );
          })}

          {/* Back wall horizontal grid lines + left/right wall perspective extensions */}
          {Array.from({ length: backRows - 1 }, (_, i) => {
            const frac = (i + 1) / backRows;
            const by = backY0 + (backY1 - backY0) * frac;
            const edgeY = 705 * frac;
            return (
              <g key={`row-${i}`}>
                <line x1="0" y1={edgeY} x2={backX0} y2={by} />
                <line x1={backX0} y1={by} x2={backX1} y2={by} />
                <line x1={backX1} y1={by} x2="600" y2={edgeY} />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Layer 1: Crisp Monochrome Portrait (Alpha-Matted, Zero Halo, Solid Face & Flannel) */}
      <canvas
        ref={canvasRef}
        width={600}
        height={705}
        aria-label="Foto profil Muhammad Fardan"
        className="relative z-10 w-full h-full block object-cover select-none"
      />

      {/* Layer 2: Subtle bottom scrim blending seamlessly into the dark identity bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#0e0e12] via-[#0e0e12]/45 to-transparent"
      />
    </div>
  );
};

type SlotPhase = "hidden" | "spinning" | "locked";

interface LetterSlot {
  char: string;
  phase: SlotPhase;
}

const Preloader = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [slots, setSlots] = useState<LetterSlot[]>(() =>
    PRELOADER_TARGET.split("").map(() => ({
      char: "",
      phase: "hidden",
    }))
  );

  useEffect(() => {
    const win = window as unknown as {
      lenis?: {
        stop: () => void;
        start: () => void;
      };
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    win.lenis?.stop();

    const DURATION = 2150;
    const SCRAMBLE_INTERVAL = 42;
    const startTime = performance.now();
    let lastScramble = 0;
    let rafId = 0;
    let exitTimer: number | undefined;
    let cancelled = false;

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / DURATION);
      const eased = 1 - Math.pow(1 - rawT, 2.05);
      const pct = Math.min(100, Math.round(eased * 100));

      setProgress(pct);

      const shouldScramble = now - lastScramble >= SCRAMBLE_INTERVAL;
      if (shouldScramble || rawT >= 1) {
        lastScramble = now;
        setSlots((prev) =>
          PRELOADER_TARGET.split("").map((targetChar, i) => {
            const appearAt = i * 8;
            const lockAt = 24 + i * 11;

            if (rawT >= 1 || pct >= lockAt) {
              return { char: targetChar, phase: "locked" };
            }
            if (pct >= appearAt) {
              const randomChar =
                PRELOADER_CHARS[
                  Math.floor(Math.random() * PRELOADER_CHARS.length)
                ];
              return { char: randomChar, phase: "spinning" };
            }
            return prev[i];
          })
        );
      }

      if (rawT < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          if (cancelled) return;
          setIsVisible(false);
          document.body.style.overflow = prevOverflow;
          win.lenis?.start();
        }, 320);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (exitTimer !== undefined) {
        window.clearTimeout(exitTimer);
      }
      document.body.style.overflow = prevOverflow;
      win.lenis?.start();
    };
  }, []);

  const isComplete = progress >= 100;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="portfolio-preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070709] px-5 select-none overflow-hidden"
          role="status"
          aria-live="polite"
          aria-label={`Memuat portofolio ${progress}%`}
        >
          {/* Subtle monochrome structural grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          {/* Top & bottom subtle technical markers */}
          <div className="pointer-events-none absolute top-6 inset-x-6 flex items-center justify-between text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626]" />
              <span>SYS // INIT</span>
            </span>
            <span>SIJA &apos;26</span>
          </div>

          <div className="relative z-10 w-full max-w-lg flex flex-col items-center">
            {/* Sequential Gacha / Spin WELCOME Letters */}
            <div
              className="flex items-center justify-center gap-1.5 sm:gap-2.5 mb-8"
              aria-label="WELCOME"
            >
              {slots.map((slot, idx) => {
                const isLocked = slot.phase === "locked";
                const isSpinning = slot.phase === "spinning";
                const isHidden = slot.phase === "hidden";

                return (
                  <motion.div
                    key={idx}
                    initial={false}
                    animate={{
                      opacity: isHidden ? 0.14 : 1,
                      y: isHidden ? 8 : 0,
                      scale: isLocked ? [1.08, 1] : 1,
                    }}
                    transition={{
                      duration: isLocked ? 0.22 : 0.14,
                      ease: "easeOut",
                    }}
                    className={`relative w-10 h-14 sm:w-14 sm:h-[72px] md:w-16 md:h-20 rounded-lg border flex items-center justify-center overflow-hidden transition-colors duration-150 ${
                      isLocked
                        ? "border-[#dc2626]/70 bg-[#dc2626]/[0.09] text-white"
                        : isSpinning
                        ? "border-white/20 bg-white/[0.04] text-neutral-300"
                        : "border-white/10 bg-white/[0.015] text-neutral-700"
                    }`}
                  >
                    <span
                      className={`font-mono text-2xl sm:text-4xl md:text-[42px] font-bold tracking-tight leading-none ${
                        isSpinning ? "opacity-80" : "opacity-100"
                      }`}
                    >
                      {slot.char || "·"}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 inset-x-0 h-[2px] transition-colors duration-150 ${
                        isLocked
                          ? "bg-[#dc2626]"
                          : isSpinning
                          ? "bg-white/30"
                          : "bg-transparent"
                      }`}
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Striped Progress Bar */}
            <div className="w-full max-w-md">
              <div className="flex items-center justify-between text-[11px] font-mono tracking-wider uppercase mb-2.5">
                <span className="text-neutral-400">
                  {isComplete ? "Ready // Launching" : "Loading Portfolio"}
                </span>
                <span className="text-white font-semibold tabular-nums">
                  {String(progress).padStart(2, "0")}%
                </span>
              </div>

              <div className="h-3.5 w-full rounded-full bg-white/[0.06] border border-white/15 p-[2px] overflow-hidden">
                <div
                  className="h-full rounded-full striped-loading-fill transition-[width] duration-75 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-6 inset-x-6 flex items-center justify-between text-[10px] sm:text-xs font-mono uppercase tracking-[0.18em] text-neutral-500">
            <span>MUHAMMAD FARDAN</span>
            <span>NEXT.JS // TAILWIND</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Client-side Canvas that renders:
 * 1. The ID Card from `/profil-idcard/2.png` (with outer red background & punch-hole removed via flood-fill,
 *    preserving the protruding "JUNIOR DEVELOPER" tag and all card details at full resolution).
 * 2. The 3D Silver Metallic Swivel Lobster-Claw Clasp from `/profil-idcard/1.png` hooked seamlessly
 *    through the card's top oval punch-hole.
 */
const IdCardWithClaspCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let isCancelled = false;
    const img1 = new window.Image();
    const img2 = new window.Image();
    img1.crossOrigin = "anonymous";
    img2.crossOrigin = "anonymous";

    let loadedCount = 0;
    const onBothLoaded = () => {
      if (isCancelled || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const w2 = img2.naturalWidth || 591;
      const h2 = img2.naturalHeight || 1004;
      const w1 = img1.naturalWidth || 591;
      const h1 = img1.naturalHeight || 1004;

      // 1. Decode 2.png and flood-fill remove outer red bg + punch hole
      const off2 = document.createElement("canvas");
      off2.width = w2;
      off2.height = h2;
      const ctx2 = off2.getContext("2d", { willReadFrequently: true });
      if (!ctx2) return;
      ctx2.drawImage(img2, 0, 0);
      const data2 = ctx2.getImageData(0, 0, w2, h2);
      const buf2 = data2.data;

      // Protect the maroon border (4px) around the white "JUNIOR DEVELOPER" tilted tag at top-right
      const protectedMask = new Uint8Array(w2 * h2);
      for (let y = 22; y <= 114; y++) {
        for (let x = 342; x <= 580; x++) {
          const i = (y * w2 + x) * 4;
          if (buf2[i + 1] > 110 && buf2[i + 2] > 110) {
            for (let dy = -4; dy <= 4; dy++) {
              for (let dx = -4; dx <= 4; dx++) {
                const ny = y + dy;
                const nx = x + dx;
                if (ny >= 0 && ny < h2 && nx >= 0 && nx < w2) {
                  protectedMask[ny * w2 + nx] = 1;
                }
              }
            }
          }
        }
      }

      // BFS flood-fill from the 4 outer corners + top oval punch-hole center (295, 80)
      const bgMask = new Uint8Array(w2 * h2);
      const queue: number[] = [
        0,
        w2 - 1,
        (h2 - 1) * w2,
        (h2 - 1) * w2 + w2 - 1,
        80 * w2 + 295,
      ];
      for (const seed of queue) bgMask[seed] = 1;

      let head = 0;
      while (head < queue.length) {
        const curr = queue[head++];
        const cx = curr % w2;
        const cy = (curr / w2) | 0;

        const neighbors = [
          cx + 1 < w2 ? curr + 1 : -1,
          cx - 1 >= 0 ? curr - 1 : -1,
          cy + 1 < h2 ? curr + w2 : -1,
          cy - 1 >= 0 ? curr - w2 : -1,
        ];

        for (const nIdx of neighbors) {
          if (nIdx === -1 || bgMask[nIdx] || protectedMask[nIdx]) continue;
          const pi = nIdx * 4;
          const r = buf2[pi];
          const g = buf2[pi + 1];
          // Red background has high R and low G
          if (r - g > 38 && g < 85) {
            bgMask[nIdx] = 1;
            queue.push(nIdx);
          }
        }
      }

      // Apply transparency to flooded background & anti-alias 1px border fringe
      for (let idx = 0; idx < w2 * h2; idx++) {
        const pi = idx * 4;
        if (bgMask[idx]) {
          buf2[pi + 3] = 0;
          continue;
        }
        const cx = idx % w2;
        const cy = (idx / w2) | 0;
        const touchesBg =
          (cx > 0 && bgMask[idx - 1]) ||
          (cx + 1 < w2 && bgMask[idx + 1]) ||
          (cy > 0 && bgMask[idx - w2]) ||
          (cy + 1 < h2 && bgMask[idx + w2]);

        if (touchesBg && !protectedMask[idx]) {
          const r = buf2[pi];
          const g = buf2[pi + 1];
          const b = buf2[pi + 2];
          if (r - g > 18) {
            // Neutralize red spill on white card edge & smooth alpha
            const neutral = Math.max(g, b);
            buf2[pi] = neutral;
            buf2[pi + 1] = neutral;
            buf2[pi + 2] = neutral;
            buf2[pi + 3] = Math.min(255, Math.round((neutral / 180) * 255));
          }
        }
      }
      ctx2.putImageData(data2, 0, 0);

      // 2. Decode 1.png and extract the 3D silver metallic swivel clasp (x: 245..348, y: 86..285)
      // Starting at y=86 cleanly removes the old grey strap stub while keeping the full D-ring & swivel hook
      const off1 = document.createElement("canvas");
      off1.width = w1;
      off1.height = h1;
      const ctx1 = off1.getContext("2d", { willReadFrequently: true });
      if (!ctx1) return;
      ctx1.drawImage(img1, 0, 0);
      const claspCropX = 245;
      const claspCropY = 86;
      const claspCropW = 104;
      const claspCropH = 199; // down to y=285 (bottom of lobster hook inside hole)
      const claspData = ctx1.getImageData(
        claspCropX,
        claspCropY,
        claspCropW,
        claspCropH
      );
      const cBuf = claspData.data;

      for (let y = 0; y < claspCropH; y++) {
        const absY = claspCropY + y;
        for (let x = 0; x < claspCropW; x++) {
          const absX = claspCropX + x;
          const pi = (y * claspCropW + x) * 4;
          const r = cBuf[pi];
          const g = cBuf[pi + 1];
          const b = cBuf[pi + 2];

          // Below card top (absY >= 245), keep only the central clasp & card bridge (absX: 263..329)
          if (absY >= 245 && (absX < 263 || absX > 329)) {
            cBuf[pi + 3] = 0;
            continue;
          }

          // Knock out red background pixels around and inside the clasp rings
          const redExcess = r - Math.max(g, b);
          if (redExcess > 38 && g < 55) {
            cBuf[pi + 3] = 0;
          } else if (redExcess > 12 && g < 165) {
            // De-spill red fringe on silver metal edge
            const metal = Math.max(g, b);
            cBuf[pi] = metal;
            cBuf[pi + 1] = metal;
            cBuf[pi + 2] = metal;
            cBuf[pi + 3] = Math.round(
              Math.max(0, Math.min(1, 1 - (redExcess - 12) / 30)) * 255
            );
          }
        }
      }

      const claspCanvas = document.createElement("canvas");
      claspCanvas.width = claspCropW;
      claspCanvas.height = claspCropH;
      const claspCtx = claspCanvas.getContext("2d");
      if (!claspCtx) return;
      claspCtx.putImageData(claspData, 0, 0);

      // 3. Composite onto unified high-res output canvas
      // Scale factor between 2.png card (522px wide) and 1.png card (415px wide) is 1.258
      // Centered precisely on holeCenterX=295: cropLeft=10, outW=570 => hole center is exact 285 (outW / 2)
      const scale = 1.258;
      const topClaspMargin = 196;
      const cropLeft = 10;
      const cropTop = 24;
      const outW = 570;
      const outH = topClaspMargin + (996 - cropTop);

      canvas.width = outW;
      canvas.height = outH;
      ctx.clearRect(0, 0, outW, outH);

      // Draw extracted ID Card from 2.png
      ctx.drawImage(
        off2,
        cropLeft,
        cropTop,
        outW,
        996 - cropTop,
        0,
        topClaspMargin,
        outW,
        996 - cropTop
      );

      // Draw scaled 3D metallic lobster clasp from 1.png aligned to 2.png's punch-hole
      const cardTopOnCanvas = topClaspMargin + (45 - cropTop);
      const holeCenterXOnCanvas = 295 - cropLeft;
      const destClaspW = claspCropW * scale;
      const destClaspH = claspCropH * scale;
      const destClaspX =
        holeCenterXOnCanvas - (294.5 - claspCropX) * scale;
      const destClaspY =
        cardTopOnCanvas - (246 - claspCropY) * scale;

      ctx.drawImage(
        claspCanvas,
        0,
        0,
        claspCropW,
        claspCropH,
        destClaspX,
        destClaspY,
        destClaspW,
        destClaspH
      );
    };

    const handleLoad = () => {
      loadedCount += 1;
      if (loadedCount === 2) onBothLoaded();
    };

    img1.onload = handleLoad;
    img2.onload = handleLoad;
    img1.src = "/profil-idcard/1.png";
    img2.src = "/profil-idcard/2.png";

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={570}
      height={1168}
      aria-label="Muhammad Fardan ID Card"
      className="w-full h-auto block pointer-events-none select-none [filter:drop-shadow(0_24px_45px_rgba(0,0,0,0.85))]"
    />
  );
};

const InteractiveLanyardCard = () => {
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const pointerStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  // Raw target displacement from resting equilibrium (0, 0)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Subtle idle pendulum sway motion values
  const swayX = useMotionValue(0);
  const swayRot = useMotionValue(0);

  // Subtle 3D hover tilt motion values (when cursor moves over card)
  const hoverTiltX = useMotionValue(0);
  const hoverTiltY = useMotionValue(0);

  // Smooth natural idle sway when not being dragged
  useAnimationFrame((time) => {
    const t = time / 1000;
    const targetSwayX = isDraggingRef.current
      ? 0
      : Math.sin(t * 1.25) * 4.2 + Math.sin(t * 0.58) * 1.5;
    const targetSwayRot = isDraggingRef.current
      ? 0
      : -Math.sin(t * 1.25 - 0.35) * 1.55;

    swayX.set(swayX.get() + (targetSwayX - swayX.get()) * 0.055);
    swayRot.set(swayRot.get() + (targetSwayRot - swayRot.get()) * 0.055);
  });

  // Smooth elastic pendulum spring physics
  const pendulumSpring = { stiffness: 110, damping: 12, mass: 1 };
  const dragX = useSpring(rawX, pendulumSpring);
  const y = useSpring(rawY, pendulumSpring);

  // Combine interactive drag spring + subtle idle sway
  const x = useTransform([dragX, swayX], ([dx, sx]: number[]) => dx + sx);

  // Real-time velocity tracking for realistic momentum swing
  const xVelocity = useVelocity(dragX);
  const yVelocity = useVelocity(y);

  // Pendulum swing rotation
  const targetRotateZ = useTransform(
    [dragX, xVelocity, swayRot],
    ([latestX, latestVx, latestSwayRot]: number[]) => {
      const posAngle = -(latestX as number) * 0.09;
      const velAngle = Math.max(
        -20,
        Math.min(20, -(latestVx as number) * 0.014)
      );
      return Math.max(
        -28,
        Math.min(28, posAngle + velAngle + (latestSwayRot as number))
      );
    }
  );
  const rotateZ = useSpring(targetRotateZ, {
    stiffness: 110,
    damping: 12,
    mass: 1,
  });

  // 3D pitch (rotateX) and yaw (rotateY) from drag + velocity + pointer hover
  const targetRotateX = useTransform(
    [y, yVelocity, hoverTiltX],
    ([latestY, latestVy, hX]: number[]) => {
      const dragPitch = -(latestY as number) * 0.05;
      const velPitch = Math.max(
        -10,
        Math.min(10, -(latestVy as number) * 0.006)
      );
      return Math.max(
        -20,
        Math.min(20, dragPitch + velPitch + (hX as number))
      );
    }
  );
  const targetRotateY = useTransform(
    [dragX, xVelocity, hoverTiltY],
    ([latestX, latestVx, hY]: number[]) => {
      const dragYaw = (latestX as number) * 0.07;
      const velYaw = Math.max(
        -12,
        Math.min(12, (latestVx as number) * 0.008)
      );
      return Math.max(-22, Math.min(22, dragYaw + velYaw + (hY as number)));
    }
  );

  const rotateX = useSpring(targetRotateX, {
    stiffness: 110,
    damping: 12,
    mass: 1,
  });
  const rotateY = useSpring(targetRotateY, {
    stiffness: 110,
    damping: 12,
    mass: 1,
  });

  // Woven Lanyard Strap SVG geometry (1:1 CSS px with fixed 380px SVG width)
  // Extends far above viewport top (y = -260) and attaches directly into the clasp D-ring bar at y = 102
  const claspX = useTransform(x, (val) => 190 + val);
  const claspY = useTransform(y, (val) => Math.max(24, 102 + val));
  const ctrlX = useTransform(x, (val) => 190 + val * 0.34);
  const ctrlY = useTransform(y, (val) => -45 + val * 0.38);

  const strapPath = useMotionTemplate`M 190 -260 Q ${ctrlX} ${ctrlY} ${claspX} ${claspY}`;

  // Parallel edge stitch paths for woven fabric realism
  const leftCtrlX = useTransform(ctrlX, (v) => v - 11);
  const leftClaspX = useTransform(claspX, (v) => v - 11);
  const rightCtrlX = useTransform(ctrlX, (v) => v + 11);
  const rightClaspX = useTransform(claspX, (v) => v + 11);

  const leftEdgePath = useMotionTemplate`M 179 -260 Q ${leftCtrlX} ${ctrlY} ${leftClaspX} ${claspY}`;
  const rightEdgePath = useMotionTemplate`M 201 -260 Q ${rightCtrlX} ${ctrlY} ${rightClaspX} ${claspY}`;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    setIsDragging(true);
    hoverTiltX.set(0);
    hoverTiltY.set(0);
    pointerStartRef.current = {
      x: e.clientX - rawX.get(),
      y: e.clientY - rawY.get(),
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) {
      const deltaX = e.clientX - pointerStartRef.current.x;
      const deltaY = e.clientY - pointerStartRef.current.y;

      const clampedX = Math.max(-180, Math.min(180, deltaX * 0.92));
      const clampedY = Math.max(-75, Math.min(190, deltaY * 0.92));

      rawX.set(clampedX);
      rawY.set(clampedY);
      return;
    }

    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      hoverTiltX.set(-relY * 12);
      hoverTiltY.set(relX * 14);
    }
  };

  const handlePointerLeave = () => {
    if (!isDraggingRef.current) {
      hoverTiltX.set(0);
      hoverTiltY.set(0);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    isDraggingRef.current = false;
    setIsDragging(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div className="relative w-full max-w-[380px] mx-auto flex flex-col items-center select-none pt-[92px] pb-1">
      {/* Continuous 60fps Woven Dark Lanyard Strap with SMK Telkom Crimson/White Accents */}
      <svg
        width="380"
        height="680"
        viewBox="0 0 380 680"
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none z-10 overflow-visible"
      >
        <defs>
          <linearGradient id="wovenStrapGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#141418" />
            <stop offset="18%" stopColor="#26262e" />
            <stop offset="50%" stopColor="#31313a" />
            <stop offset="82%" stopColor="#23232a" />
            <stop offset="100%" stopColor="#121216" />
          </linearGradient>
          <linearGradient id="crimsonStripeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#b91c1c" />
            <stop offset="50%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#991b1b" />
          </linearGradient>
          <filter id="wovenStrapShadow" x="-40%" y="-10%" width="180%" height="130%">
            <feDropShadow
              dx="3"
              dy="8"
              stdDeviation="6"
              floodColor="#000000"
              floodOpacity="0.72"
            />
          </filter>
        </defs>

        <g filter="url(#wovenStrapShadow)">
          {/* Outer Dark Fabric Binding */}
          <motion.path
            d={strapPath}
            fill="none"
            stroke="#0e0e11"
            strokeWidth="28"
            strokeLinecap="butt"
          />
          {/* Main Charcoal Woven Fabric Body */}
          <motion.path
            d={strapPath}
            fill="none"
            stroke="url(#wovenStrapGrad)"
            strokeWidth="25"
            strokeLinecap="butt"
          />
          {/* SMK Telkom Center Crimson Accent Band */}
          <motion.path
            d={strapPath}
            fill="none"
            stroke="url(#crimsonStripeGrad)"
            strokeWidth="6.5"
            strokeLinecap="butt"
          />
          {/* Crisp White Fine Pinstripe Stitch Down Center */}
          <motion.path
            d={strapPath}
            fill="none"
            stroke="rgba(255, 255, 255, 0.78)"
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />
          {/* Cross-Ribbed Woven Fabric Texture Overlay */}
          <motion.path
            d={strapPath}
            fill="none"
            stroke="rgba(9, 9, 11, 0.44)"
            strokeWidth="25"
            strokeDasharray="1.5 2.5"
          />
          {/* Subtle White Side Hem Stitches */}
          <motion.path
            d={leftEdgePath}
            fill="none"
            stroke="rgba(255, 255, 255, 0.28)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <motion.path
            d={rightEdgePath}
            fill="none"
            stroke="rgba(255, 255, 255, 0.28)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        </g>
      </svg>

      {/* Interactive Pendulum ID Card + 3D Silver Clasp Assembly */}
      <motion.div
        ref={cardRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        style={{
          x,
          y,
          rotateZ,
          rotateX,
          rotateY,
          transformOrigin: "50% 10px",
          transformPerspective: 1200,
        }}
        className={`relative z-20 w-[258px] sm:w-[268px] flex flex-col items-center touch-none will-change-transform ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Stitched Fabric Fold Loop + Metallic Rivet Wrapping the Clasp D-Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[1px] left-1/2 -translate-x-1/2 z-30 w-[28px] h-[14px] rounded-b-[4px] bg-gradient-to-b from-[#23232a] via-[#1c1c22] to-[#121216] border border-white/10 shadow-[0_3px_6px_rgba(0,0,0,0.65)] flex flex-col items-center justify-center overflow-hidden"
        >
          <span className="absolute inset-y-0 w-[6px] bg-[#dc2626]/90" />
          <span className="relative z-10 w-[5px] h-[5px] rounded-full bg-gradient-to-br from-neutral-100 via-neutral-400 to-neutral-700 ring-1 ring-black/60" />
        </div>

        <IdCardWithClaspCanvas />
      </motion.div>

      <p className="mt-2.5 text-[11px] font-mono text-neutral-400 tracking-wide flex items-center gap-1.5">
        <GripHorizontal className="w-3.5 h-3.5 text-[#dc2626]" />
        <span>Tarik dan lepaskan kartu ID untuk mengayunkan</span>
      </p>
    </div>
  );
};

const projectsData = [
  {
    title: "Ojo Nganggur",
    category: "Career Simulation Platform",
    year: "2026",
    desc: "Platform simulasi karier dan eksplorasi pekerjaan berbasis AI dengan rekomendasi profesi, simulasi tugas nyata, bimbingan mentor, pelacakan progres skill, dan pembuat portofolio digital.",
    tech: ["Laravel", "PHP", "Blade", "JavaScript"],
    image: "/foto-project/Project-OjoNganggur.jpg",
    github: "https://github.com/vegaschoolskomda/sefest-2026",
  },
  {
    title: "SoftiFy",
    category: "Student Productivity App",
    year: "2026",
    desc: "Platform produktivitas pelajar dalam satu dashboard terpadu yang menggabungkan AI Assistant, sistem gamifikasi challenge dan leaderboard, manajemen tugas, target belajar, serta diary aktivitas.",
    tech: ["Laravel", "PHP", "Tailwind CSS", "MySQL"],
    image: "/foto-project/Project-SoftiFy.jpg",
    github: "https://github.com/Dhafinz/SoftiFy",
  },
  {
    title: "AquaPulse",
    category: "IoT & Edge-AI Web App",
    year: "2026",
    desc: "Sistem monitoring dan prediksi kualitas air akuarium pintar berbasis ESP32, Hybrid Edge-AI, dan micro-feeding dengan telemetri ketinggian, kejernihan, suhu air, serta deteksi populasi ikan secara real-time.",
    tech: ["ESP32 IoT", "Hybrid Edge-AI", "MQTT / WebSocket", "Web Dashboard"],
    image: "/foto-project/Project-AquaPulse.png",
    github: "https://github.com/Fardan07/AquaPulse",
  },
  {
    title: "PajakPeta",
    category: "Civic Tech Web App",
    year: "2026",
    desc: "Aplikasi web pemetaan dan visualisasi data anggaran pajak daerah berbasis peta interaktif untuk memantau realisasi proyek publik dan laporan lapangan warga.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Interactive Map"],
    image: "/foto-project/Project-Pajakpeta.png",
    github: "https://github.com/Fardan07/pajak-peta",
  },
  {
    title: "CekKontrak",
    category: "Document Analysis App",
    year: "2026",
    desc: "Aplikasi web analisis dan pengecekan dokumen kontrak secara terstruktur untuk membedah klausul hukum dari berkas PDF atau DOCX menjadi poin ringkas yang mudah dipahami.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/foto-project/ProjectCekkontrak.png",
    github: "https://github.com/Fardan07/cek-kontrak",
  },
  {
    title: "SekreKita",
    category: "Productivity Web App",
    year: "2026",
    desc: "Aplikasi web manajemen administrasi dan kesekretariatan kelas digital dengan pengaturan jadwal mata pelajaran, pencatatan tugas, dan generator pengingat WhatsApp otomatis.",
    tech: ["Next.js", "React", "Tailwind CSS", "Local Storage"],
    image: "/foto-project/Project-Sekrekita.png",
    github: "https://github.com/Fardan07/sekrekita",
  },
  {
    title: "Facility Helpdesk",
    category: "Internal System",
    year: "2026",
    desc: "Aplikasi pelaporan kerusakan fasilitas sekolah berbasis tiket dengan pelacakan status perbaikan.",
    tech: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    image: "/foto-project/weblaporfasilitas.png",
    github: "https://github.com/Fardan07/project_ukl_sija2",
  },
];

const navItems = [
  { id: "profil", href: "#profil", label: "Profil", icon: User },
  { id: "skills", href: "#skills", label: "Keahlian", icon: Layers },
  { id: "projects", href: "#projects", label: "Proyek", icon: FolderGit2 },
  { id: "certificates", href: "#certificates", label: "Sertifikat", icon: Award },
  { id: "contact", href: "#contact", label: "Kontak", icon: Mail },
];

const certificatesData = [
  {
    title: "Multimedia In Action (MIA) 2026 — Web In Action",
    issuer: "KSM Multimedia UPNVJ",
    year: "2026",
    category: "Kompetisi Web — Proyek PajakPeta",
    image: "/foto-sertifikat/MIA 2026 - Fardan.png",
  },
  {
    title: "DigiUp Certification",
    issuer: "Telkom University",
    year: "2025",
    category: "Sertifikasi Kompetensi Digital",
    image: "/foto-sertifikat/DigiUp Fardan.png",
  },
  {
    title: "ElevAlte Event",
    issuer: "ElevAlte Exhibition",
    year: "2025",
    category: "Workshop & Ekshibisi Teknologi",
    image: "/foto-sertifikat/ElevAlte - Fardan.png",
  },
  {
    title: "FicpactCup Competition",
    issuer: "Ficpact Tech Committee",
    year: "2025",
    category: "Kompetisi Pengembangan Web",
    image: "/foto-sertifikat/FicpactCup - Fardan.jpeg",
  },
  {
    title: "Sefest Exhibition",
    issuer: "Sefest Organization",
    year: "2025",
    category: "Pameran Proyek Perangkat Lunak",
    image: "/foto-sertifikat/Sefest - Fardan.png",
  },
  {
    title: "Cyber Security Awareness",
    issuer: "Telkom Indonesia & YPT",
    year: "2024",
    category: "Pelatihan Kesadaran Keamanan Siber",
    image: "/foto-sertifikat/Cyber Security Awareness - Fardan.png",
  },
];

export default function Portfolio() {
  const [selectedCert, setSelectedCert] = useState<{
    image: string;
    title: string;
  } | null>(null);
  const [activeSection, setActiveSection] = useState("profil");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (!target) return;

    setActiveSection(targetId.replace("#", ""));

    const win = window as unknown as {
      lenis?: {
        scrollTo: (
          target: Element,
          options: {
            offset: number;
            duration: number;
            easing: (t: number) => number;
          }
        ) => void;
      };
    };

    const isMobile = window.innerWidth < 768;
    const scrollOffset = isMobile ? -12 : -84;

    if (typeof window !== "undefined" && win.lenis) {
      win.lenis.scrollTo(target, {
        offset: scrollOffset,
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      const top =
        target.getBoundingClientRect().top + window.scrollY + scrollOffset;
      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <Preloader />
      <main className="min-h-screen relative bg-transparent text-neutral-100 selection:bg-[#dc2626] selection:text-white overflow-x-clip">
        {/* Floating Glassmorphism Navigation (Desktop Top Pill & Mobile Bottom Pill) */}
        <nav
          aria-label="Navigasi utama"
          className="fixed bottom-4 md:bottom-auto md:top-5 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-md md:w-auto md:max-w-none backdrop-blur-md bg-white/5 border border-white/15 shadow-lg shadow-black/40 rounded-full px-1.5 py-1.5 md:px-2 md:py-1.5"
        >
          <ul className="grid grid-cols-5 md:flex items-center md:gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="flex justify-center">
                  <a
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={`w-full md:w-auto flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-1.5 py-1.5 px-1 md:px-4 md:py-2 rounded-full text-[9.5px] min-[375px]:text-[10.5px] md:text-xs font-mono tracking-tight md:tracking-normal whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-white/12 text-white font-semibold"
                        : "text-neutral-300 hover:text-white hover:bg-white/[0.06]"
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 md:hidden shrink-0 transition-colors ${
                        isActive ? "text-[#ef4444]" : "text-neutral-400"
                      }`}
                    />
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Hero Section (Compact top spacing; Lanyard connects seamlessly from top edge of viewport) */}
        <section
          id="about"
          className="relative flex items-start justify-center px-4 sm:px-6 pt-0 pb-14 lg:pb-20 border-b border-white/10 scroll-mt-24"
        >
          <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Left Column: Direct Technical Bio */}
            <div className="lg:col-span-7 text-left order-2 lg:order-1 pt-2 lg:pt-28">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-neutral-900/70 backdrop-blur-md text-[11px] font-mono text-neutral-200 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626]" />
              <span>Frontend &amp; Web Developer — Sidoarjo, ID</span>
            </div>

            <MultilingualTypewriter />

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05] mb-6">
              MUHAMMAD FARDAN
            </h1>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-xl mb-8">
              Siswa Sistem Informatika, Jaringan, dan Aplikasi (SIJA) di SMK
              Telkom Sidoarjo yang berfokus pada pengembangan antarmuka web
              menggunakan React, Next.js, Tailwind CSS, serta sistem backend
              berbasis PHP dan MySQL.
            </p>

            {/* Primary Links */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, "#projects")}
                className="px-4 py-2.5 rounded-lg bg-[#dc2626] text-white text-xs font-mono font-bold hover:bg-[#b91c1c] transition-colors"
              >
                Lihat Proyek
              </a>
              <a
                href="mailto:contact.fardan07@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-lg surface-card flex items-center justify-center text-neutral-300 hover:text-white"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/Fardan07"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg surface-card flex items-center justify-center text-neutral-300 hover:text-white"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-fardan-5a32a4423/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg surface-card flex items-center justify-center text-neutral-300 hover:text-white"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/pardannnn7/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg surface-card flex items-center justify-center text-neutral-300 hover:text-white"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Hanging Lanyard ID Card anchored to top */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2 self-start">
            <InteractiveLanyardCard />
          </div>
        </div>
      </section>

      {/* About Me Section (Directly after Hero / Lanyard Section) */}
      <section id="profil" className="border-b border-white/10 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            {/* Left Column: Monochrome Red-Grid Portrait Card + Identity Greeting */}
            <ScrollReveal className="md:col-span-5" delay={0}>
              <div className="max-w-sm mx-auto md:max-w-none rounded-2xl border border-white/10 overflow-hidden shadow-xl bg-[#0e0e12]">
                <AboutRedGridPortrait />
                <div className="px-5 py-4 border-t border-white/10 bg-[#0e0e12] flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs font-mono font-semibold uppercase tracking-widest text-[#ef4444] mb-0.5">
                      HI, I&apos;M
                    </span>
                    <p className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-tight">
                      Muhammad Fardan
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-mono text-neutral-300 border border-white/15 bg-white/[0.04] px-2.5 py-1 rounded-full">
                    SIJA &apos;26
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column: About Me Copy + Concise Highlights */}
            <ScrollReveal className="md:col-span-7" delay={0.12}>
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626]" />
                <span>01 // Tentang Saya</span>
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6">
                About Me
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
                <p>
                  Halo, saya{" "}
                  <span className="text-white font-semibold">
                    Muhammad Fardan
                  </span>
                  —siswa jurusan{" "}
                  <span className="text-neutral-100">
                    Sistem Informatika, Jaringan, dan Aplikasi (SIJA)
                  </span>{" "}
                  di SMK Telkom Sidoarjo. Saya berfokus pada pengembangan
                  aplikasi web modern menggunakan React, Next.js, dan Tailwind
                  CSS, serta membangun fondasi backend dengan PHP dan MySQL.
                </p>
                <p>
                  Dalam setiap proyek, saya terbiasa merancang antarmuka yang
                  terstruktur, responsif di berbagai ukuran layar, dan mudah
                  digunakan—mulai dari sistem pelaporan internal sekolah,
                  perangkat administrasi kelas digital, hingga aplikasi
                  visualisasi data publik berbasis peta interaktif.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
                {[
                  { label: "Fokus Utama", value: "Frontend & Fullstack Web" },
                  { label: "Pendidikan", value: "SMK Telkom Sidoarjo — SIJA" },
                  { label: "Domisili", value: "Sidoarjo, Indonesia" },
                ].map((item, idx) => (
                  <ScrollReveal
                    key={item.label}
                    delay={0.18 + idx * 0.08}
                    y={18}
                    className="h-full"
                  >
                    <div className="surface-card p-3.5 h-full">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                        {item.label}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-white">
                        {item.value}
                      </span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Skills & Languages Section */}
      <section
        id="skills"
        className="py-20 px-4 sm:px-6 border-b border-white/10 bg-neutral-950/30 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto">
          {/* Stack & Languages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Software Skills */}
            <div>
              <ScrollReveal>
                <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626]" />
                  <span>02 // Teknologi &amp; Perangkat</span>
                </h2>
              </ScrollReveal>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {[
                  { icon: <FaHtml5 className="w-5 h-5" />, name: "HTML5" },
                  { icon: <FaCss3Alt className="w-5 h-5" />, name: "CSS3" },
                  {
                    icon: <SiJavascript className="w-5 h-5" />,
                    name: "JavaScript",
                  },
                  {
                    icon: <SiTypescript className="w-5 h-5" />,
                    name: "TypeScript",
                  },
                  { icon: <FaReact className="w-5 h-5" />, name: "React" },
                  {
                    icon: <SiNextdotjs className="w-5 h-5" />,
                    name: "Next.js",
                  },
                  {
                    icon: <SiTailwindcss className="w-5 h-5" />,
                    name: "Tailwind",
                  },
                  { icon: <FaPhp className="w-5 h-5" />, name: "PHP" },
                  { icon: <SiLaravel className="w-5 h-5" />, name: "Laravel" },
                  { icon: <SiMysql className="w-5 h-5" />, name: "MySQL" },
                  { icon: <FaNodeJs className="w-5 h-5" />, name: "Node.js" },
                  { icon: <FaPython className="w-5 h-5" />, name: "Python" },
                  { icon: <FaFigma className="w-5 h-5" />, name: "Figma" },
                ].map((skill, i) => (
                  <ScrollReveal
                    key={i}
                    delay={0.05 + i * 0.045}
                    y={18}
                    className="h-full"
                  >
                    <div className="surface-card p-3 h-full flex items-center gap-2.5 text-neutral-200 hover:text-white">
                      <span className="text-neutral-300">{skill.icon}</span>
                      <span className="text-xs font-mono truncate">
                        {skill.name}
                      </span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <ScrollReveal delay={0.08}>
                <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626]" />
                  <span>03 // Bahasa</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.16}>
                <div className="surface-card p-6 space-y-6">
                  {[
                    {
                      name: "Bahasa Indonesia",
                      level: "Penutur Asli",
                      percent: "95%",
                    },
                    {
                      name: "Bahasa Inggris",
                      level: "Profesional Dasar",
                      percent: "75%",
                    },
                  ].map((lang, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-baseline text-xs font-mono mb-2">
                        <span className="text-neutral-100 font-semibold">
                          {lang.name}
                        </span>
                        <span className="text-neutral-400">
                          {lang.level} ({lang.percent})
                        </span>
                      </div>
                      <div className="progress-bar-bg">
                        <div
                          className="progress-bar-fill"
                          style={{ width: lang.percent }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-20 px-4 sm:px-6 border-b border-white/10 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626]" />
                  <span>04 // Portofolio</span>
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Proyek Terpilih
                </h2>
              </div>
              <a
                href="https://github.com/Fardan07"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white transition-colors"
              >
                <span>Arsip GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((project, idx) => (
              <ScrollReveal
                key={idx}
                delay={0.08 + idx * 0.09}
                className="h-full"
              >
                <article className="surface-card overflow-hidden flex flex-col group h-full">
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0d0d11] border-b border-white/10">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-300 ease-out"
                    />
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 mb-1.5">
                        <span className="text-neutral-200 font-semibold">
                          {project.category}
                        </span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="text-base font-bold text-white mb-1.5">
                        {project.title}
                      </h3>

                      <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                        {project.desc}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tech.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10.5px] font-mono text-neutral-300 bg-black/40 border border-white/10 px-2 py-0.5 rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-neutral-100 hover:text-[#ef4444] transition-colors"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        <span>Kode Sumber</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section
        id="certificates"
        className="py-20 px-4 sm:px-6 border-b border-white/10 bg-neutral-950/30 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="mb-12">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626]" />
                <span>05 // Kredensial</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Sertifikat &amp; Partisipasi
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certificatesData.map((cert, idx) => (
              <ScrollReveal
                key={idx}
                delay={0.08 + idx * 0.08}
                className="h-full"
              >
                <div
                  onClick={() =>
                    setSelectedCert({ image: cert.image, title: cert.title })
                  }
                  className="surface-card overflow-hidden flex flex-col cursor-pointer group h-full"
                >
                  <div className="relative aspect-[1.414] w-full overflow-hidden bg-neutral-950/80 p-3 flex items-center justify-center border-b border-white/10">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-2 group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-xs font-mono text-neutral-100 bg-neutral-900/90 px-3 py-1.5 rounded border border-white/15 flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-[#ef4444]" />{" "}
                        Perbesar
                      </span>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1.5 text-neutral-400">
                        <span>{cert.issuer}</span>
                        <span className="text-neutral-300">{cert.year}</span>
                      </div>

                      <h3 className="text-sm font-bold text-white leading-snug">
                        {cert.title}
                      </h3>
                    </div>

                    <p className="text-xs text-neutral-300 mt-2">
                      {cert.category}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer
        id="contact"
        className="pt-16 pb-28 md:pb-16 px-4 sm:px-6 bg-[#070709]/85 backdrop-blur-xl scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto">
          <ScrollReveal delay={0}>
            <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 mb-10 border-b border-white/10 gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#dc2626]" />
                <span className="text-xs font-mono text-neutral-200">
                  Terbuka untuk magang dan kolaborasi proyek web
                </span>
              </div>
              <a
                href="#about"
                onClick={(e) => scrollToSection(e, "#about")}
                className="text-xs font-mono text-neutral-300 hover:text-white transition-colors border border-white/15 bg-white/[0.03] px-3 py-1.5 rounded-lg"
              >
                Kembali ke atas ↑
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3">
                  Kontak Langsung
                </h4>
                <a
                  href="mailto:contact.fardan07@gmail.com"
                  className="text-base sm:text-lg font-medium text-white hover:text-[#ef4444] transition-colors break-all"
                >
                  contact.fardan07@gmail.com
                </a>
                <p className="text-xs font-mono text-neutral-400 mt-1">
                  Sidoarjo, Jawa Timur, Indonesia
                </p>
              </div>

              <div className="sm:text-right">
                <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3">
                  Tautan
                </h4>
                <div className="flex sm:justify-end gap-5 text-sm text-neutral-300 font-mono">
                  <a
                    href="https://github.com/Fardan07"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/muhammad-fardan-5a32a4423/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://www.instagram.com/pardannnn7/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.18} y={16}>
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-neutral-400">
              <p>© {new Date().getFullYear()} Muhammad Fardan.</p>
              <span>Next.js &amp; Tailwind CSS</span>
            </div>
          </ScrollReveal>
        </div>
      </footer>

      {/* Modal / Lightbox for Certificates */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-3xl aspect-[1.414] bg-[#0d0d10] rounded-xl overflow-hidden border border-white/15 cursor-default flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 z-30 text-neutral-400 hover:text-white bg-neutral-900 w-8 h-8 rounded-lg flex items-center justify-center transition-colors border border-white/15"
              aria-label="Tutup pratinjau"
            >
              ✕
            </button>

            <div className="absolute top-4 left-5 z-30">
              <span className="text-xs font-mono text-neutral-200">
                {selectedCert.title}
              </span>
            </div>

            <div className="relative w-[88%] h-[82%] mt-6">
              <Image
                src={selectedCert.image}
                alt={selectedCert.title}
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
      </main>
    </>
  );
}
