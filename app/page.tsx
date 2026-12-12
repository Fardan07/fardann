"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useTheme } from "next-themes";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
  type PanInfo,
} from "framer-motion";
import {
  Mail,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Check,
  User,
  Layers,
  FolderGit2,
  Award,
  Sun,
  Moon,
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

/* ============================================================================
   1. Reusable GPU-Accelerated Scroll Reveal
   ============================================================================ */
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
  y = 24,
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

/* ============================================================================
   2. Intro Preloader Overlay ("WELCOME" Scramble Spin -> Full Circle Reveal)
   ============================================================================ */
type IntroPhase = "scrambling" | "revealing" | "done";

const WELCOME_WORD = "WELCOME";
const SCRAMBLE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

interface WelcomeIntroOverlayProps {
  phase: IntroPhase;
}

const WelcomeIntroOverlay = ({ phase }: WelcomeIntroOverlayProps) => {
  const [chars, setChars] = useState<string[]>(() =>
    WELCOME_WORD.split("").map(() => "")
  );
  const [lockedCount, setLockedCount] = useState(0);

  useEffect(() => {
    if (phase !== "scrambling") return;

    const startTime = performance.now();
    const firstLockMs = 300;
    const lockStepMs = 145;
    const scrambleIntervalMs = 42;
    let lastScramble = 0;
    let rafId = 0;
    let cancelled = false;

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;

      let locked = 0;
      for (let i = 0; i < WELCOME_WORD.length; i++) {
        if (elapsed >= firstLockMs + i * lockStepMs) {
          locked = i + 1;
        }
      }
      setLockedCount(locked);

      if (
        now - lastScramble >= scrambleIntervalMs ||
        locked === WELCOME_WORD.length
      ) {
        lastScramble = now;
        setChars(
          WELCOME_WORD.split("").map((targetChar, i) => {
            if (i < locked) return targetChar;
            return SCRAMBLE_ALPHABET[
              Math.floor(Math.random() * SCRAMBLE_ALPHABET.length)
            ];
          })
        );
      }

      if (locked < WELCOME_WORD.length) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [phase]);

  return (
    <div
      className="fixed inset-0 z-40 bg-[#0F0F11] dark:bg-[#F8FAFC] text-white dark:text-slate-900 flex items-center justify-center select-none pointer-events-auto"
      role="status"
      aria-live="polite"
      aria-label="Welcome"
    >
      <motion.div
        animate={
          phase === "revealing"
            ? { opacity: 0, scale: 0.94 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="flex items-center justify-center tracking-[0.28em] text-3xl sm:text-5xl font-semibold pl-[0.28em]"
      >
        {WELCOME_WORD.split("").map((_, idx) => {
          const isLocked = idx < lockedCount;
          const displayChar = chars[idx] || "\u00A0";
          return (
            <motion.span
              key={idx}
              animate={isLocked ? { opacity: 1, y: 0 } : { opacity: 0.55, y: 0 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className={`inline-block min-w-[1.05ch] text-center will-change-transform ${
                isLocked
                  ? "text-white dark:text-slate-900"
                  : "text-neutral-400 dark:text-slate-400"
              }`}
            >
              {displayChar}
            </motion.span>
          );
        })}
      </motion.div>
    </div>
  );
};

/* ============================================================================
   3. Hero Intro Icons (ICON ONLY — Clean Brand SVGs)
   ============================================================================ */
const GeminiIcon = () => (
  <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none" aria-hidden="true">
    <defs>
      <linearGradient
        id="geminiGrad"
        x1="2"
        y1="2"
        x2="26"
        y2="26"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#1A73E8" />
        <stop offset="55%" stopColor="#4285F4" />
        <stop offset="100%" stopColor="#60A5FA" />
      </linearGradient>
    </defs>
    <path
      d="M14 2C14.5 8.5 19.5 13.5 26 14C19.5 14.5 14.5 19.5 14 26C13.5 19.5 8.5 14.5 2 14C8.5 13.5 13.5 8.5 14 2Z"
      fill="url(#geminiGrad)"
    />
  </svg>
);

const AntigravityIcon = () => (
  <svg
    viewBox="0 0 28 28"
    className="w-7 h-7 text-slate-900 dark:text-white transition-colors duration-300"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6.2 21.5L13.3 5.8C13.6 5.1 14.4 5.1 14.7 5.8L21.8 21.5"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.6 17.4C11.9 15.1 16.1 15.1 18.4 17.4"
      stroke="#2563EB"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="14" cy="6" r="1.8" fill="#2563EB" />
  </svg>
);

const ChatGPTIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-7 h-7 text-[#10A37F]"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
  </svg>
);

const ClaudeIcon = () => (
  <svg
    viewBox="0 0 28 28"
    className="w-7 h-7 text-[#D97757]"
    fill="none"
    aria-hidden="true"
  >
    <g stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
      <line x1="14" y1="3.5" x2="14" y2="24.5" />
      <line x1="3.5" y1="14" x2="24.5" y2="14" />
      <line x1="6.6" y1="6.6" x2="21.4" y2="21.4" />
      <line x1="21.4" y1="6.6" x2="6.6" y2="21.4" />
      <line x1="9.9" y1="4.4" x2="18.1" y2="23.6" strokeWidth="1.7" />
      <line x1="23.6" y1="9.9" x2="4.4" y2="18.1" strokeWidth="1.7" />
    </g>
    <circle cx="14" cy="14" r="2.2" fill="currentColor" />
  </svg>
);

const CodeSlashIcon = () => (
  <span className="font-mono text-xl font-bold tracking-tighter text-[#2563EB] dark:text-sky-400 select-none leading-none transition-colors duration-300">
    &lt;/&gt;
  </span>
);

/* ============================================================================
   4. Hero Section ("to my" top-left + "Portofolio" + 7 Frosted Glass Icon Tiles)
   ============================================================================ */
interface OrbitalIconSpec {
  id: string;
  ariaLabel: string;
  icon: React.ReactNode;
  desktopX: number;
  desktopY: number;
  mobileX: number;
  mobileY: number;
  restRotate: number;
  floatDuration: number;
  floatAmp: number;
  parallaxDepth: number;
}

const HERO_ORBITAL_ICONS: OrbitalIconSpec[] = [
  {
    id: "code",
    ariaLabel: "Code",
    icon: <CodeSlashIcon />,
    desktopX: -330,
    desktopY: -152,
    mobileX: -124,
    mobileY: -150,
    restRotate: -12,
    floatDuration: 4.8,
    floatAmp: -10,
    parallaxDepth: 14,
  },
  {
    id: "react",
    ariaLabel: "React",
    icon: <FaReact className="w-7 h-7 text-[#0EA5E9]" />,
    desktopX: -380,
    desktopY: 18,
    mobileX: -132,
    mobileY: 132,
    restRotate: 10,
    floatDuration: 5.6,
    floatAmp: 10,
    parallaxDepth: -12,
  },
  {
    id: "typescript",
    ariaLabel: "TypeScript",
    icon: <SiTypescript className="w-7 h-7 text-[#3178C6] rounded-[4px]" />,
    desktopX: -224,
    desktopY: 170,
    mobileX: -44,
    mobileY: 178,
    restRotate: -14,
    floatDuration: 5.1,
    floatAmp: -9,
    parallaxDepth: 16,
  },
  {
    id: "gemini",
    ariaLabel: "Gemini",
    icon: <GeminiIcon />,
    desktopX: 308,
    desktopY: -162,
    mobileX: 122,
    mobileY: -146,
    restRotate: 14,
    floatDuration: 5.4,
    floatAmp: -10,
    parallaxDepth: -15,
  },
  {
    id: "antigravity",
    ariaLabel: "Antigravity",
    icon: <AntigravityIcon />,
    desktopX: 382,
    desktopY: -4,
    mobileX: 132,
    mobileY: 126,
    restRotate: -9,
    floatDuration: 4.6,
    floatAmp: 9,
    parallaxDepth: 18,
  },
  {
    id: "chatgpt",
    ariaLabel: "ChatGPT",
    icon: <ChatGPTIcon />,
    desktopX: 236,
    desktopY: 168,
    mobileX: 46,
    mobileY: 176,
    restRotate: 15,
    floatDuration: 6.2,
    floatAmp: -10,
    parallaxDepth: -13,
  },
  {
    id: "claude",
    ariaLabel: "Claude",
    icon: <ClaudeIcon />,
    desktopX: 10,
    desktopY: -198,
    mobileX: 0,
    mobileY: -186,
    restRotate: -8,
    floatDuration: 5.9,
    floatAmp: 8,
    parallaxDepth: 11,
  },
];

const OrbitalIconTile = ({
  item,
  index,
  isDesktop,
  heroReady,
  mouseX,
  mouseY,
}: {
  item: OrbitalIconSpec;
  index: number;
  isDesktop: boolean;
  heroReady: boolean;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}) => {
  const parallaxX = useTransform(
    mouseX,
    [-0.5, 0.5],
    isDesktop ? [-item.parallaxDepth, item.parallaxDepth] : [0, 0]
  );
  const parallaxY = useTransform(
    mouseY,
    [-0.5, 0.5],
    isDesktop ? [-item.parallaxDepth * 0.75, item.parallaxDepth * 0.75] : [0, 0]
  );

  const targetX = isDesktop ? item.desktopX : item.mobileX;
  const targetY = isDesktop ? item.desktopY : item.mobileY;

  return (
    <motion.div
      style={{ x: parallaxX, y: parallaxY }}
      className="absolute left-1/2 top-1/2 -ml-7 -mt-7 md:-ml-8 md:-mt-8 z-10 pointer-events-auto"
    >
      <motion.div
        initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
        animate={
          heroReady
            ? {
                x: targetX,
                y: targetY,
                scale: 1,
                opacity: 1,
                rotate: item.restRotate,
              }
            : { x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }
        }
        transition={{
          type: "spring",
          stiffness: 170,
          damping: 18,
          delay: heroReady ? 0.16 + index * 0.055 : 0,
        }}
      >
        <motion.div
          animate={
            heroReady
              ? {
                  y: [0, item.floatAmp, 0],
                  rotate: [0, 3, -2.5, 0],
                }
              : undefined
          }
          transition={{
            duration: item.floatDuration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.75 + index * 0.18,
          }}
          whileHover={{ scale: 1.1, y: item.floatAmp - 3 }}
          aria-label={item.ariaLabel}
          title={item.ariaLabel}
          className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/80 dark:bg-white/10 backdrop-blur-xl backdrop-saturate-150 border border-slate-200/80 dark:border-white/15 shadow-[0_14px_32px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_14px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] flex items-center justify-center will-change-transform cursor-default select-none transition-colors duration-300"
        >
          {item.icon}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const HeroIntroSection = ({ heroReady }: { heroReady: boolean }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(true);
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, { stiffness: 70, damping: 22 });
  const smoothMouseY = useSpring(rawMouseY, { stiffness: 70, damping: 22 });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    rawMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-transparent px-4 select-none scroll-mt-24"
    >
      {/* 7 Frosted-Glass Icon-Only Tiles */}
      <div className="pointer-events-none absolute inset-0">
        {HERO_ORBITAL_ICONS.map((item, idx) => (
          <OrbitalIconTile
            key={item.id}
            item={item}
            index={idx}
            isDesktop={isDesktop}
            heroReady={heroReady}
            mouseX={smoothMouseX}
            mouseY={smoothMouseY}
          />
        ))}
      </div>

      {/* Central Editorial Title Lockup: Small "to my" at top-left + Large "Portofolio" */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 text-center will-change-transform"
      >
        <div className="relative inline-block pt-6 sm:pt-8 md:pt-9">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{
              duration: 0.55,
              delay: heroReady ? 0.12 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute top-0 sm:top-1 left-1 sm:left-2 font-display italic font-light text-base sm:text-xl md:text-2xl tracking-wide text-slate-600 dark:text-slate-400 leading-none pointer-events-none transition-colors duration-300"
          >
            to my
          </motion.span>

          <h1 className="font-display font-semibold text-6xl sm:text-8xl md:text-9xl tracking-tight text-slate-900 dark:text-slate-50 leading-[0.9] transition-colors duration-300">
            Portofolio
          </h1>
        </div>
      </motion.div>
    </section>
  );
};

/* ============================================================================
   5. Existing Portfolio Data (All 7 Projects & 6 Certificates Preserved Intact)
   ============================================================================ */
interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  year: string;
  desc: string;
  image: string;
  width: number;
  height: number;
  tech?: string[];
  github?: string;
  liveDemo?: string;
  credentialUrl?: string;
}

const projectsData: ShowcaseItem[] = [
  {
    id: "ojo-nganggur",
    title: "Ojo Nganggur",
    subtitle: "Career Simulation Platform",
    meta: "Career Simulation Platform",
    year: "2026",
    desc: "Platform simulasi karier dan eksplorasi pekerjaan berbasis AI dengan rekomendasi profesi, simulasi tugas nyata, bimbingan mentor, pelacakan progres skill, dan pembuat portofolio digital.",
    tech: ["Laravel", "PHP", "Blade", "JavaScript"],
    image: "/foto-project/Project-OjoNganggur.jpg",
    width: 1024,
    height: 472,
    github: "https://github.com/vegaschoolskomda/sefest-2026",
  },
  {
    id: "softify",
    title: "SoftiFy",
    subtitle: "Student Productivity App",
    meta: "Student Productivity App",
    year: "2026",
    desc: "Platform produktivitas pelajar dalam satu dashboard terpadu yang menggabungkan AI Assistant, sistem gamifikasi challenge dan leaderboard, manajemen tugas, target belajar, serta diary aktivitas.",
    tech: ["Laravel", "PHP", "Tailwind CSS", "MySQL"],
    image: "/foto-project/Project-SoftiFy.jpg",
    width: 1024,
    height: 530,
    github: "https://github.com/Dhafinz/SoftiFy",
  },
  {
    id: "aquapulse",
    title: "AquaPulse",
    subtitle: "IoT & Edge-AI Web App",
    meta: "IoT & Edge-AI Web App",
    year: "2026",
    desc: "Sistem monitoring dan prediksi kualitas air akuarium pintar berbasis ESP32, Hybrid Edge-AI, dan micro-feeding dengan telemetri ketinggian, kejernihan, suhu air, serta deteksi populasi ikan secara real-time.",
    tech: ["ESP32 IoT", "Hybrid Edge-AI", "MQTT / WebSocket", "Web Dashboard"],
    image: "/foto-project/Project-AquaPulse.png",
    width: 1024,
    height: 576,
    github: "https://github.com/Fardan07/AquaPulse",
  },
  {
    id: "pajakpeta",
    title: "PajakPeta",
    subtitle: "Civic Tech Web App",
    meta: "Civic Tech Web App",
    year: "2026",
    desc: "Aplikasi web pemetaan dan visualisasi data anggaran pajak daerah berbasis peta interaktif untuk memantau realisasi proyek publik dan laporan lapangan warga.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Leaflet.js"],
    image: "/foto-project/Project-Pajakpeta.png",
    width: 1270,
    height: 667,
    github: "https://github.com/Fardan07/pajak-peta",
    liveDemo: "https://pajak-peta.vercel.app",
  },
  {
    id: "cekkontrak",
    title: "CekKontrak",
    subtitle: "Document Analysis App",
    meta: "Document Analysis App",
    year: "2026",
    desc: "Aplikasi web analisis dan pengecekan dokumen kontrak secara terstruktur untuk membedah klausul hukum dari berkas PDF atau DOCX menjadi poin ringkas yang mudah dipahami.",
    tech: ["React", "TypeScript", "Express.js", "PostgreSQL"],
    image: "/foto-project/ProjectCekkontrak.png",
    width: 1267,
    height: 657,
    github: "https://github.com/Fardan07/cek-kontrak",
  },
  {
    id: "sekrekita",
    title: "SekreKita",
    subtitle: "Productivity Web App",
    meta: "Productivity Web App",
    year: "2026",
    desc: "Aplikasi web manajemen administrasi dan kesekretariatan kelas digital dengan pengaturan jadwal mata pelajaran, pencatatan tugas, dan generator pengingat WhatsApp otomatis.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/foto-project/Project-Sekrekita.png",
    width: 1279,
    height: 669,
    github: "https://github.com/Fardan07/sekrekita",
    liveDemo: "https://sekrekita.vercel.app",
  },
  {
    id: "facility-helpdesk",
    title: "Facility Helpdesk",
    subtitle: "Internal System",
    meta: "Internal System",
    year: "2026",
    desc: "Aplikasi pelaporan kerusakan fasilitas sekolah berbasis tiket dengan pelacakan status perbaikan.",
    tech: ["Laravel", "PHP", "Tailwind CSS", "MySQL"],
    image: "/foto-project/weblaporfasilitas.png",
    width: 1893,
    height: 998,
    github: "https://github.com/Fardan07/project_ukl_sija2",
  },
];

const certificatesData: ShowcaseItem[] = [
  {
    id: "mia-2026",
    title: "Multimedia In Action (MIA) 2026 — Web In Action",
    subtitle: "KSM Multimedia UPNVJ",
    meta: "KSM Multimedia UPNVJ",
    year: "2026",
    desc: 'Sertifikat partisipasi kompetisi Web In Action Track pada ajang Multimedia In Action (MIA) 2026 di UPN "Veteran" Jakarta melalui pengembangan aplikasi web PajakPeta.',
    image: "/foto-sertifikat/MIA 2026 - Fardan.png",
    width: 2250,
    height: 1629,
  },
  {
    id: "digiup-2025",
    title: "DigiUp Certification",
    subtitle: "Telkom University",
    meta: "Telkom University",
    year: "2025",
    desc: "Sertifikasi kompetensi digital yang diselenggarakan oleh Telkom University untuk menguji penguasaan dasar pengembangan teknologi informasi.",
    image: "/foto-sertifikat/DigiUp Fardan.png",
    width: 2339,
    height: 1654,
  },
  {
    id: "elevalte-2025",
    title: "ElevAlte Event",
    subtitle: "ElevAlte Exhibition",
    meta: "ElevAlte Exhibition",
    year: "2025",
    desc: "Partisipasi aktif dalam rangkaian workshop dan ekshibisi teknologi ElevAlte 2025.",
    image: "/foto-sertifikat/ElevAlte - Fardan.png",
    width: 2200,
    height: 1700,
  },
  {
    id: "ficpactcup-2025",
    title: "FicpactCup Competition",
    subtitle: "Ficpact Tech Committee",
    meta: "Ficpact Tech Committee",
    year: "2025",
    desc: "Sertifikat partisipasi pada kompetisi pengembangan web tingkat pelajar yang diselenggarakan oleh Ficpact Tech Committee.",
    image: "/foto-sertifikat/FicpactCup - Fardan.jpeg",
    width: 1600,
    height: 1131,
  },
  {
    id: "sefest-2025",
    title: "Sefest Exhibition",
    subtitle: "Sefest Organization",
    meta: "Sefest Organization",
    year: "2025",
    desc: "Partisipasi dalam pameran proyek perangkat lunak pada ajang Sefest 2025.",
    image: "/foto-sertifikat/Sefest - Fardan.png",
    width: 2340,
    height: 1655,
  },
  {
    id: "cyber-security-2024",
    title: "Cyber Security Awareness",
    subtitle: "Telkom Indonesia & YPT",
    meta: "Telkom Indonesia & YPT",
    year: "2024",
    desc: 'Sertifikat kelulusan pelatihan Cyber Security Awareness bertema "Membangun Kesadaran Siber: Keamanan Digital untuk Generasi Masa Depan" oleh Telkom Indonesia & Yayasan Pendidikan Telkom.',
    image: "/foto-sertifikat/Cyber Security Awareness - Fardan.png",
    width: 2250,
    height: 1541,
  },
];

const skillsList = [
  { icon: <FaHtml5 className="w-5 h-5 text-[#E34F26]" />, name: "HTML5" },
  { icon: <FaCss3Alt className="w-5 h-5 text-[#1572B6]" />, name: "CSS3" },
  { icon: <SiJavascript className="w-5 h-5 text-[#D9A700]" />, name: "JavaScript" },
  { icon: <SiTypescript className="w-5 h-5 text-[#3178C6]" />, name: "TypeScript" },
  { icon: <FaReact className="w-5 h-5 text-[#0EA5E9]" />, name: "React" },
  {
    icon: (
      <SiNextdotjs className="w-5 h-5 text-slate-900 dark:text-white transition-colors duration-300" />
    ),
    name: "Next.js",
  },
  { icon: <SiTailwindcss className="w-5 h-5 text-[#06B6D4]" />, name: "Tailwind CSS" },
  { icon: <FaPhp className="w-5 h-5 text-[#6170B5]" />, name: "PHP" },
  { icon: <SiLaravel className="w-5 h-5 text-[#FF2D20]" />, name: "Laravel" },
  { icon: <SiMysql className="w-5 h-5 text-[#0088A9]" />, name: "MySQL" },
  { icon: <FaNodeJs className="w-5 h-5 text-[#339933]" />, name: "Node.js" },
  { icon: <FaPython className="w-5 h-5 text-[#3776AB]" />, name: "Python" },
  {
    icon: (
      <FaFigma className="w-5 h-5 text-slate-900 dark:text-white transition-colors duration-300" />
    ),
    name: "Figma",
  },
];

const navItems = [
  { id: "profil", href: "#profil", label: "Profil", icon: User },
  { id: "skills", href: "#skills", label: "Keahlian", icon: Layers },
  { id: "projects", href: "#projects", label: "Proyek", icon: FolderGit2 },
  { id: "certificates", href: "#certificates", label: "Sertifikat", icon: Award },
  { id: "contact", href: "#contact", label: "Kontak", icon: Mail },
];

/* ============================================================================
   6. Reusable 3-Card Directional Smooth-Slide Showcase Carousel + Zoom Modal
   ============================================================================ */
interface SpotlightShowcaseProps {
  id: string;
  sectionTitle: string;
  items: ShowcaseItem[];
  variant: "projects" | "certificates";
}

const slideSpring = {
  type: "spring" as const,
  stiffness: 240,
  damping: 28,
  mass: 0.9,
};

const SpotlightShowcase = ({
  id,
  sectionTitle,
  items,
  variant,
}: SpotlightShowcaseProps) => {
  const [[activeIndex, direction], setPage] = useState<[number, number]>([0, 1]);
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);
  const total = items.length;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const paginate = useCallback(
    (dir: 1 | -1) => {
      setPage(([prev]) => [(prev + dir + total) % total, dir]);
    },
    [total]
  );

  useEffect(() => {
    if (!selectedItem) return;
    const win = window as unknown as {
      lenis?: { stop: () => void; start: () => void };
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    win.lenis?.stop();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      win.lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (selectedItem) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      paginate(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      paginate(1);
    }
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x <= -45) {
      paginate(1);
    } else if (info.offset.x >= 45) {
      paginate(-1);
    }
  };

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const activeItem = items[activeIndex];

  const visibleCards = isDesktop
    ? [
        { slot: -1 as const, item: items[prevIndex] },
        { slot: 0 as const, item: items[activeIndex] },
        { slot: 1 as const, item: items[nextIndex] },
      ]
    : [{ slot: 0 as const, item: items[activeIndex] }];

  const aspectClass =
    variant === "projects" ? "aspect-[16/10]" : "aspect-[1.414/1]";
  const stageHeightClass =
    variant === "projects"
      ? "h-[280px] sm:h-[340px] md:h-[330px] lg:h-[360px]"
      : "h-[300px] sm:h-[360px] md:h-[355px] lg:h-[385px]";

  const desktopCardVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "178%" : "-178%",
      scale: 0.72,
      opacity: 0,
      zIndex: 5,
    }),
    center: (slot: number) => ({
      x: slot === 0 ? "0%" : slot < 0 ? "-94%" : "94%",
      scale: slot === 0 ? 1 : 0.84,
      opacity: slot === 0 ? 1 : 0.6,
      zIndex: slot === 0 ? 20 : 10,
    }),
    exit: (dir: number) => ({
      x: dir > 0 ? "-178%" : "178%",
      scale: 0.72,
      opacity: 0,
      zIndex: 5,
    }),
  };

  const mobileCardVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "105%" : "-105%",
      scale: 0.92,
      opacity: 0,
      zIndex: 10,
    }),
    center: () => ({
      x: "0%",
      scale: 1,
      opacity: 1,
      zIndex: 20,
    }),
    exit: (dir: number) => ({
      x: dir > 0 ? "-105%" : "105%",
      scale: 0.92,
      opacity: 0,
      zIndex: 10,
    }),
  };

  return (
    <section
      id={id}
      className="pt-24 pb-20 md:pt-28 md:pb-24 px-4 sm:px-6 border-b border-slate-300/60 dark:border-white/10 bg-transparent scroll-mt-24 transition-colors duration-300"
    >
      <ScrollReveal>
        <div
          tabIndex={0}
          onKeyDown={handleStageKeyDown}
          aria-label={`${sectionTitle} carousel`}
          className="relative overflow-hidden max-w-6xl mx-auto bg-white/60 backdrop-blur-xl backdrop-saturate-150 border border-slate-200/80 shadow-[0_20px_60px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-neutral-900/55 dark:backdrop-blur-xl dark:backdrop-saturate-150 dark:border-white/12 dark:shadow-[0_20px_60px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] rounded-[32px] px-4 py-10 sm:px-8 md:px-10 md:py-14 outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 dark:focus-visible:ring-white/25 transition-colors duration-300"
        >
          {/* Subtle Ambient Glass Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/55 via-transparent to-slate-200/25 dark:from-white/[0.05] dark:via-transparent dark:to-sky-500/[0.04]"
          />

          <div className="relative z-10">
            {/* Centered Clean Header + Animated Active Item Subtitle */}
            <div className="text-center mb-8 md:mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 transition-colors duration-300">
                {sectionTitle}
              </h2>
              <div className="mt-2 min-h-[1.75rem] flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={activeItem.id}
                    initial={{ opacity: 0, y: direction > 0 ? 8 : -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: direction > 0 ? -8 : 8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300"
                  >
                    {activeItem.title}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Directional Smooth-Slide Stage + High-Contrast Frosted Glass Arrow Controls */}
            <div className="relative px-11 sm:px-14 md:px-16">
              {/* Prev Arrow Button */}
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label={`Sebelumnya di ${sectionTitle}`}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/90 text-slate-800 border border-slate-200/80 shadow-md hover:bg-slate-900 hover:text-white hover:border-slate-900 dark:bg-neutral-800/85 dark:text-white dark:border-white/15 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45)] dark:hover:bg-white dark:hover:text-slate-950 dark:hover:border-white backdrop-blur-md flex items-center justify-center hover:scale-105 active:scale-95 transition-[transform,color,background-color,border-color] duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Clipped Smooth-Sliding Stage */}
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.14}
                onDragEnd={handleDragEnd}
                className={`relative w-full ${stageHeightClass} overflow-hidden flex items-center justify-center touch-pan-y`}
              >
                <AnimatePresence
                  initial={false}
                  custom={direction}
                  mode="popLayout"
                >
                  {visibleCards.map(({ slot, item }) => {
                    const isActive = slot === 0;
                    return (
                      <motion.div
                        key={item.id}
                        custom={direction}
                        variants={
                          isDesktop ? desktopCardVariants : mobileCardVariants
                        }
                        initial="enter"
                        animate={
                          isDesktop
                            ? desktopCardVariants.center(slot)
                            : mobileCardVariants.center()
                        }
                        exit="exit"
                        transition={slideSpring}
                        onClick={() => {
                          if (slot === -1) paginate(-1);
                          else if (slot === 1) paginate(1);
                          else setSelectedItem(item);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            if (slot === -1) paginate(-1);
                            else if (slot === 1) paginate(1);
                            else setSelectedItem(item);
                          }
                        }}
                        aria-label={
                          isActive
                            ? `Buka detail ${item.title}`
                            : `Pindah ke ${item.title}`
                        }
                        className={`absolute ${
                          isDesktop ? "w-[36%]" : "w-[94%] max-w-[420px]"
                        } group cursor-pointer select-none will-change-transform`}
                      >
                        <div
                          className={`overflow-hidden rounded-3xl bg-white/90 border border-slate-200/70 text-slate-900 dark:bg-neutral-900/85 dark:border-white/15 dark:text-white backdrop-blur-md transition-colors duration-300 ${
                            isActive
                              ? "shadow-lg dark:shadow-2xl"
                              : "shadow-md dark:shadow-xl"
                          }`}
                        >
                          {/* Tightly Wrapped Rounded Image (100% Uncropped, Smooth Corners) */}
                          <div className={`relative w-full ${aspectClass}`}>
                            <div className="absolute inset-0 p-2.5 sm:p-3 flex items-center justify-center">
                              <Image
                                src={item.image}
                                alt={item.title}
                                width={item.width}
                                height={item.height}
                                sizes={
                                  isActive
                                    ? "(max-width: 768px) 84vw, 38vw"
                                    : "26vw"
                                }
                                className={`block max-w-full max-h-full w-auto h-auto rounded-xl md:rounded-2xl overflow-hidden shadow-sm ring-1 ring-black/5 dark:ring-white/10 transition-transform duration-500 ease-out ${
                                  isActive ? "group-hover:scale-[1.02]" : ""
                                }`}
                              />
                            </div>
                          </div>

                          {/* Minimal Initial Footer: Title Only */}
                          <div className="px-4 py-3 border-t border-slate-200/70 dark:border-white/10 text-center">
                            <h3
                              className={`font-semibold truncate ${
                                isActive
                                  ? "text-sm sm:text-base text-slate-900 dark:text-slate-100"
                                  : "text-xs text-slate-700 dark:text-slate-300"
                              }`}
                            >
                              {item.title}
                            </h3>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>

              {/* Next Arrow Button */}
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label={`Berikutnya di ${sectionTitle}`}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/90 text-slate-800 border border-slate-200/80 shadow-md hover:bg-slate-900 hover:text-white hover:border-slate-900 dark:bg-neutral-800/85 dark:text-white dark:border-white/15 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45)] dark:hover:bg-white dark:hover:text-slate-950 dark:hover:border-white backdrop-blur-md flex items-center justify-center hover:scale-105 active:scale-95 transition-[transform,color,background-color,border-color] duration-200 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Minimal Index Counter & Hint */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs font-mono text-slate-600 dark:text-slate-300">
              <span className="tabular-nums text-slate-900 dark:text-slate-100 font-semibold">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <span className="hidden sm:inline text-slate-400 dark:text-slate-500">
                ·
              </span>
              <span>Klik gambar untuk detail</span>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Shared Smooth Zoom-In Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            key="showcase-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 cursor-zoom-out"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <motion.div
              key="showcase-modal-panel"
              initial={{ scale: 0.86, opacity: 0, y: 14 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 10 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 28,
              }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto md:overflow-hidden bg-white/95 dark:bg-neutral-900/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200/80 dark:border-white/15 cursor-default"
            >
              {/* Close Button (X) */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Tutup detail"
                className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-white/95 dark:bg-neutral-800/90 hover:bg-slate-900 dark:hover:bg-white backdrop-blur-md border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:text-white dark:hover:text-slate-950 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left (~58%): Tightly Wrapped Uncropped Image with Smooth Rounded Corners */}
                <div className="md:col-span-7 bg-slate-100/70 dark:bg-white/[0.03] p-5 sm:p-7 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-200/70 dark:border-white/10">
                  <div className={`relative w-full ${aspectClass}`}>
                    <div className="absolute inset-0 p-1 sm:p-2 flex items-center justify-center">
                      <Image
                        src={selectedItem.image}
                        alt={selectedItem.title}
                        width={selectedItem.width}
                        height={selectedItem.height}
                        sizes="(max-width: 768px) 90vw, 520px"
                        className="block max-w-full max-h-full w-auto h-auto rounded-xl md:rounded-2xl overflow-hidden shadow-md ring-1 ring-black/5 dark:ring-white/10"
                      />
                    </div>
                  </div>
                </div>

                {/* Right (~42%): Spacious Readable Info Panel */}
                <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-2 pr-8">
                      <span>{selectedItem.meta}</span>
                      <span className="text-slate-300 dark:text-slate-600">
                        ·
                      </span>
                      <span className="tabular-nums">{selectedItem.year}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-snug mb-3">
                      {selectedItem.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selectedItem.desc}
                    </p>

                    {selectedItem.tech && selectedItem.tech.length > 0 && (
                      <div className="mt-5">
                        <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                          Tech Stack
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedItem.tech.map((t) => (
                            <span
                              key={t}
                              className="text-xs font-mono text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-white/10 border border-slate-200/80 dark:border-white/12 px-2.5 py-1 rounded-full"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-200/70 dark:border-white/10">
                    {selectedItem.github && (
                      <a
                        href={selectedItem.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-medium hover:bg-[#2563EB] dark:hover:bg-slate-200 transition-colors"
                      >
                        <FaGithub className="w-4 h-4" />
                        <span>Source GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {selectedItem.liveDemo && (
                      <a
                        href={selectedItem.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-900 dark:text-slate-100 text-xs font-medium transition-colors"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {variant === "certificates" &&
                      selectedItem.credentialUrl && (
                        <a
                          href={selectedItem.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-medium hover:bg-[#2563EB] dark:hover:bg-slate-200 transition-colors"
                        >
                          <span>Lihat Kredensial</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                    {variant === "certificates" &&
                      !selectedItem.credentialUrl && (
                        <span className="text-xs font-mono text-slate-600 dark:text-slate-300">
                          Diterbitkan oleh {selectedItem.subtitle} (
                          {selectedItem.year})
                        </span>
                      )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

/* ============================================================================
   7. Closing Section — "Let's Collaborate" (Dot-Grid + Frosted Glass Bubbles)
   ============================================================================ */
interface CollaborateSectionProps {
  onScrollTop: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const COLLABORATE_TEXT = "Let's Collaborate";

const CollaborateSection = ({ onScrollTop }: CollaborateSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.45 });
  const [typedCount, setTypedCount] = useState(0);
  const [typingDone, setTypingDone] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    if (typedCount >= COLLABORATE_TEXT.length) {
      const doneTimer = window.setTimeout(() => setTypingDone(true), 140);
      return () => window.clearTimeout(doneTimer);
    }

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => prev + 1);
    }, 55);

    return () => window.clearTimeout(timer);
  }, [isInView, typedCount]);

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText("contact.fardan07@gmail.com");
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = "mailto:contact.fardan07@gmail.com";
    }
  };

  const bubbleBaseClass =
    "bg-white/85 dark:bg-neutral-900/80 backdrop-blur-xl backdrop-saturate-150 rounded-full px-5 py-3 shadow-[0_10px_30px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] border border-slate-200/80 dark:border-white/15 flex items-center gap-3 text-sm md:text-base font-medium text-slate-800 dark:text-slate-100 hover:border-slate-900 hover:bg-slate-900 hover:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-slate-950 transition-colors duration-200 cursor-pointer whitespace-nowrap";

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="min-h-[85vh] flex flex-col justify-between relative overflow-hidden bg-transparent pt-12 scroll-mt-24"
    >
      {/* Main Centered Stage */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-24 md:py-28">
        <div className="relative w-full max-w-4xl flex flex-col items-center justify-center md:min-h-[340px]">
          {/* Stage 1: Typewriter Headline */}
          <h2
            aria-label={COLLABORATE_TEXT}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-center min-h-[1.2em] flex items-center justify-center transition-colors duration-300"
          >
            <span>{COLLABORATE_TEXT.slice(0, typedCount)}</span>
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: isInView && !typingDone ? 1 : 0 }}
              transition={{ duration: 0.35 }}
              className="typewriter-cursor inline-block w-[3px] h-[0.9em] bg-slate-900 dark:bg-slate-50 ml-1.5 rounded-full"
            />
          </h2>

          {/* Stage 2: 4 Staggered Frosted-Glass Contact Bubbles — Desktop Orbital Positions */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 14 }}
            animate={
              typingDone
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.75, y: 14 }
            }
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 22,
              delay: 0.12,
            }}
            className="hidden md:block absolute top-2 left-6 lg:left-14"
          >
            <motion.a
              href="https://www.instagram.com/pardannnn7/"
              target="_blank"
              rel="noopener noreferrer"
              animate={typingDone ? { y: [0, -5, 0] } : undefined}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
              whileHover={{ scale: 1.05, y: -3 }}
              className={bubbleBaseClass}
            >
              <FaInstagram className="w-5 h-5 shrink-0" />
              <span>@pardannnn7</span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 14 }}
            animate={
              typingDone
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.75, y: 14 }
            }
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 22,
              delay: 0.37,
            }}
            className="hidden md:block absolute top-5 right-6 lg:right-16"
          >
            <motion.a
              href="https://www.linkedin.com/in/muhammad-fardan-5a32a4423/"
              target="_blank"
              rel="noopener noreferrer"
              animate={typingDone ? { y: [0, 5, 0] } : undefined}
              transition={{
                duration: 5.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.9,
              }}
              whileHover={{ scale: 1.05, y: -3 }}
              className={bubbleBaseClass}
            >
              <FaLinkedin className="w-5 h-5 shrink-0" />
              <span>Muhammad Fardan</span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 14 }}
            animate={
              typingDone
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.75, y: 14 }
            }
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 22,
              delay: 0.62,
            }}
            className="hidden md:block absolute bottom-3 left-4 lg:left-12"
          >
            <motion.button
              type="button"
              onClick={handleCopyEmail}
              animate={typingDone ? { y: [0, -4, 0] } : undefined}
              transition={{
                duration: 5.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.2,
              }}
              whileHover={{ scale: 1.05, y: -3 }}
              className={bubbleBaseClass}
              title="Klik untuk menyalin email"
            >
              {emailCopied ? (
                <Check className="w-5 h-5 shrink-0 text-emerald-500" />
              ) : (
                <Mail className="w-5 h-5 shrink-0" />
              )}
              <span>
                {emailCopied ? "Email disalin!" : "contact.fardan07@gmail.com"}
              </span>
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 14 }}
            animate={
              typingDone
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.75, y: 14 }
            }
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 22,
              delay: 0.87,
            }}
            className="hidden md:block absolute bottom-6 right-10 lg:right-20"
          >
            <motion.a
              href="https://github.com/Fardan07"
              target="_blank"
              rel="noopener noreferrer"
              animate={typingDone ? { y: [0, 5, 0] } : undefined}
              transition={{
                duration: 5.1,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5,
              }}
              whileHover={{ scale: 1.05, y: -3 }}
              className={bubbleBaseClass}
            >
              <FaGithub className="w-5 h-5 shrink-0" />
              <span>Fardan07</span>
            </motion.a>
          </motion.div>

          {/* Mobile (< 768px) Clean Wrapped Pill Cluster */}
          <div className="md:hidden flex flex-wrap justify-center gap-3 mt-8">
            <motion.a
              href="https://www.instagram.com/pardannnn7/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.75, y: 14 }}
              animate={
                typingDone
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.75, y: 14 }
              }
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 22,
                delay: 0.12,
              }}
              className={bubbleBaseClass}
            >
              <FaInstagram className="w-4 h-4 shrink-0" />
              <span>@pardannnn7</span>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/muhammad-fardan-5a32a4423/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.75, y: 14 }}
              animate={
                typingDone
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.75, y: 14 }
              }
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 22,
                delay: 0.37,
              }}
              className={bubbleBaseClass}
            >
              <FaLinkedin className="w-4 h-4 shrink-0" />
              <span>Muhammad Fardan</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              initial={{ opacity: 0, scale: 0.75, y: 14 }}
              animate={
                typingDone
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.75, y: 14 }
              }
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 22,
                delay: 0.62,
              }}
              className={bubbleBaseClass}
            >
              {emailCopied ? (
                <Check className="w-4 h-4 shrink-0 text-emerald-500" />
              ) : (
                <Mail className="w-4 h-4 shrink-0" />
              )}
              <span>
                {emailCopied ? "Email disalin!" : "contact.fardan07@gmail.com"}
              </span>
            </motion.button>

            <motion.a
              href="https://github.com/Fardan07"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.75, y: 14 }}
              animate={
                typingDone
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.75, y: 14 }
              }
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 22,
                delay: 0.87,
              }}
              className={bubbleBaseClass}
            >
              <FaGithub className="w-4 h-4 shrink-0" />
              <span>Fardan07</span>
            </motion.a>
          </div>
        </div>
      </div>

      {/* Minimal Bottom Footer Bar (Copyright + Back to Top ONLY) */}
      <div className="relative z-10 border-t border-slate-200/80 dark:border-white/10 bg-white/45 dark:bg-neutral-950/45 backdrop-blur-md px-4 sm:px-6 pt-5 pb-24 md:py-5 transition-colors duration-300">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-600 dark:text-slate-400">
          <p>© 2026 Muhammad Fardan</p>
          <a
            href="#about"
            onClick={onScrollTop}
            className="text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            Kembali ke atas ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

/* ============================================================================
   7.5 Hydration-Safe Dark / Light Mode Toggle Button (Inside Glass Navbar)
   ============================================================================ */
const subscribeNoop = () => () => {};

const ThemeToggleButton = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const isDark = isClient && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Beralih ke Light Mode" : "Beralih ke Dark Mode"}
      title={isDark ? "Light Mode" : "Dark Mode"}
      className="relative w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center shrink-0 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-900/[0.06] dark:hover:bg-white/12 transition-colors cursor-pointer"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ rotate: -65, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 65, scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            <Sun className="w-4 h-4 text-amber-400" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 65, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: -65, scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            <Moon className="w-4 h-4" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};

/* ============================================================================
   8. Main Portfolio Page
   ============================================================================ */
export default function Portfolio() {
  const [introPhase, setIntroPhase] = useState<IntroPhase>("scrambling");
  const [heroReady, setHeroReady] = useState(false);
  const [activeSection, setActiveSection] = useState("profil");

  // Intro Timeline + Lenis Smooth Scroll Synchronization
  useEffect(() => {
    const win = window as unknown as {
      lenis?: {
        stop: () => void;
        start: () => void;
        resize: () => void;
      };
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    win.lenis?.stop();

    const revealTimer = window.setTimeout(() => {
      setIntroPhase("revealing");
    }, 1620);

    const heroReadyTimer = window.setTimeout(() => {
      setHeroReady(true);
    }, 2140);

    const doneTimer = window.setTimeout(() => {
      setIntroPhase("done");
      document.body.style.overflow = prevOverflow;
      win.lenis?.start();
      // Recalculate full document height once 100vh lock is released so Lenis smooth scroll works immediately
      requestAnimationFrame(() => {
        win.lenis?.resize();
      });
    }, 2560);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(heroReadyTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
      win.lenis?.start();
    };
  }, []);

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
    const scrollOffset = isMobile ? -12 : -96;

    if (typeof window !== "undefined" && win.lenis) {
      win.lenis.scrollTo(target, {
        offset: scrollOffset,
        duration: 1.25,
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

  const isIntroActive = introPhase !== "done";

  return (
    <>
      {/* Dark WELCOME Scramble Overlay — unmounted cleanly once circle reveal completes */}
      {isIntroActive && <WelcomeIntroOverlay phase={introPhase} />}

      {/* Main Landing Page — locked to 100vh during intro so circle(50% 50%) expands from exact viewport center */}
      <motion.main
        initial={{ clipPath: "circle(0% at 50% 50%)" }}
        animate={
          introPhase === "scrambling"
            ? { clipPath: "circle(0% at 50% 50%)" }
            : introPhase === "revealing"
            ? { clipPath: "circle(150% at 50% 50%)" }
            : { clipPath: "none" }
        }
        style={isIntroActive ? { willChange: "clip-path" } : undefined}
        transition={{
          duration: introPhase === "revealing" ? 0.9 : 0,
          ease: [0.76, 0, 0.24, 1],
        }}
        className={`relative bg-transparent text-slate-900 dark:text-slate-50 selection:bg-slate-900 selection:text-white dark:selection:bg-white dark:selection:text-slate-950 transition-colors duration-300 ${
          isIntroActive
            ? "h-screen overflow-hidden z-50"
            : "min-h-screen overflow-x-clip z-0"
        }`}
      >
        {/* Global Base Color Layer (#FAF9F6 Light / #09090B Dark) */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-20 pointer-events-none bg-[#FAF9F6] dark:bg-[#09090B] transition-colors duration-300"
        />

        {/* Single Persistent Global Grid Background from bg-grid.jpg (dark:invert ONLY on this layer) */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 pointer-events-none bg-repeat bg-top dark:invert dark:opacity-80 dark:contrast-110 transition-[opacity,filter] duration-300"
          style={{
            backgroundImage: "url('/bg-grid.jpg')",
            backgroundSize: "576px 1024px",
          }}
        />

        {/* Apple-Style Frosted Glass Floating Navigation + Dark/Light Mode Toggle */}
        <nav
          aria-label="Navigasi utama"
          className="fixed bottom-4 md:bottom-auto md:top-5 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-md md:w-auto md:max-w-none bg-white/70 dark:bg-neutral-900/65 backdrop-blur-xl backdrop-saturate-150 border border-slate-200/80 dark:border-white/15 shadow-[0_8px_32px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.14)] rounded-full px-1.5 py-1.5 md:px-2 md:py-1.5 flex items-center transition-colors duration-300"
        >
          <ul className="flex-1 grid grid-cols-5 md:flex items-center md:gap-1">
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
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-semibold shadow-sm"
                        : "text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-900/[0.06] dark:hover:bg-white/10"
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 md:hidden shrink-0 transition-colors ${
                        isActive
                          ? "text-white dark:text-slate-950"
                          : "text-slate-600 dark:text-slate-300"
                      }`}
                    />
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div
            aria-hidden="true"
            className="mx-1 md:mx-1.5 h-5 w-px bg-slate-300/80 dark:bg-white/15 shrink-0"
          />

          <ThemeToggleButton />
        </nav>

        {/* 1. Hero Section ("to my" + "Portofolio" + 7 Frosted Glass Icon Tiles) */}
        <HeroIntroSection heroReady={heroReady} />

        {/* 2. About Me Section */}
        <section
          id="profil"
          className="bg-transparent border-b border-slate-300/60 dark:border-white/10 pt-24 pb-20 md:pt-28 md:pb-24 scroll-mt-24 transition-colors duration-300"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              {/* Left Column: Clean Studio Portrait Card */}
              <ScrollReveal className="md:col-span-5" delay={0}>
                <div className="max-w-sm mx-auto md:max-w-none rounded-2xl border border-slate-200/80 dark:border-white/15 overflow-hidden shadow-[0_18px_40px_-20px_rgba(15,23,42,0.16)] dark:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)] bg-white dark:bg-neutral-900 transition-colors duration-300">
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-slate-100 dark:bg-neutral-800">
                    <Image
                      src="/fardanportofolio - Diedit.png"
                      alt="Foto profil Muhammad Fardan"
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-[center_5%] scale-[1.02] contrast-[1.04]"
                    />
                  </div>
                  <div className="px-5 py-4 border-t border-slate-200/80 dark:border-white/10 bg-white dark:bg-neutral-900 transition-colors duration-300">
                    <span className="block text-xs font-mono font-semibold uppercase tracking-widest text-[#2563EB] dark:text-sky-400 mb-0.5">
                      HI, I&apos;M
                    </span>
                    <p className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-tight">
                      Muhammad Fardan
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Right Column: About Me Heading + Copy + Highlights */}
              <ScrollReveal className="md:col-span-7" delay={0.12}>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-6 transition-colors duration-300">
                  About Me
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed transition-colors duration-300">
                  <p>
                    Halo, saya{" "}
                    <span className="text-slate-900 dark:text-slate-50 font-semibold">
                      Muhammad Fardan
                    </span>
                    —siswa jurusan{" "}
                    <span className="text-slate-900 dark:text-slate-50 font-medium">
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
                        <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                          {item.label}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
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

        {/* 3. Skills & Tools Section */}
        <section
          id="skills"
          className="pt-24 pb-20 md:pt-28 md:pb-24 px-4 sm:px-6 border-b border-slate-300/60 dark:border-white/10 bg-transparent scroll-mt-24 transition-colors duration-300"
        >
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="text-center mb-10 md:mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 transition-colors duration-300">
                  Skills &amp; Tools
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
              {skillsList.map((skill, i) => (
                <ScrollReveal
                  key={skill.name}
                  delay={0.04 + i * 0.035}
                  y={16}
                  className="h-full"
                >
                  <div className="surface-card px-4 py-3.5 h-full flex items-center gap-3 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white">
                    <span className="w-9 h-9 rounded-xl bg-slate-100/90 dark:bg-white/10 border border-slate-200/60 dark:border-white/10 flex items-center justify-center shrink-0 transition-colors duration-300">
                      {skill.icon}
                    </span>
                    <span className="text-xs sm:text-sm font-medium truncate">
                      {skill.name}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Selected Projects — Directional Smooth-Slide 3-Card Carousel + Zoom Modal */}
        <SpotlightShowcase
          id="projects"
          sectionTitle="Selected Projects"
          items={projectsData}
          variant="projects"
        />

        {/* 5. Certificates — Directional Smooth-Slide 3-Card Carousel + Zoom Modal */}
        <SpotlightShowcase
          id="certificates"
          sectionTitle="Certificates"
          items={certificatesData}
          variant="certificates"
        />

        {/* 6. Closing Section — "Let's Collaborate" + Minimal Footer */}
        <CollaborateSection onScrollTop={(e) => scrollToSection(e, "#about")} />
      </motion.main>
    </>
  );
}
