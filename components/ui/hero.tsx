"use client";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Award,
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Building2,
  Users,
  Star,
  Clock,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef, useCallback, memo } from "react";

// ============ Types ============
interface SlideStats {
  value: string;
  label: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}

interface Slide {
  id: number;
  type: "brand" | "academics" | "facilities" | "admission";
  title?: string;
  highlight?: string;
  desc?: string;
  image: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  tagline?: string;
  subTagline?: string;
  stats?: SlideStats[];
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

// ============ Data ============
const slides: Slide[] = [
  {
    id: 1,
    type: "brand",
    image: "/Image/logo aliman.jpg",
    tagline: "Al-Iman School & College",
    subTagline: "Nurturing Knowledge, Moral Values & Future Leaders",
  },
  {
    id: 2,
    type: "academics",
    title: "Empowering Minds,",
    highlight: "Shaping Futures",
    desc: "Combining modern academic curriculum with strong moral values to foster critical thinkers, innovators, and compassionate leaders.",
    image: "/Image/al-iman hero-2.jpeg",
    icon: GraduationCap,
    stats: [
      { value: "100%", label: "Pass Rate", icon: TrendingUp },
      { value: "A+", label: "Academic Distinction", icon: Star },
    ],
    ctaText: "Explore Academics",
    ctaLink: "/academics",
    secondaryCtaText: "View Curriculum",
    secondaryCtaLink: "/curriculum",
  },
  {
    id: 3,
    type: "facilities",
    title: "Modern Facilities,",
    highlight: "Holistic Growth",
    desc: "State-of-the-art science labs, multimedia classrooms, rich libraries, and sports fields for complete mental & physical development.",
    image: "/Image/al-iman hero-3.jpeg",
    icon: BookOpen,
    stats: [
      { value: "50+", label: "Expert Faculty", icon: Users },
      { value: "Smart", label: "Classrooms", icon: Building2 },
    ],
    ctaText: "Campus Tour",
    ctaLink: "/facilities",
    secondaryCtaText: "Virtual Tour",
    secondaryCtaLink: "/virtual-tour",
  },
  {
    id: 4,
    type: "admission",
    title: "Build a Strong Foundation",
    highlight: "For Bright Tomorrow",
    desc: "Admissions are open for the upcoming academic session. Secure your child's seat in an environment of excellence.",
    image: "/Image/al-iman hero-4.jpeg",
    icon: Award,
    stats: [
      { value: "2000+", label: "Students", icon: Users },
      { value: "25+", label: "Years Experience", icon: Clock },
    ],
    ctaText: "Apply For Admission",
    ctaLink: "/admissions",
    secondaryCtaText: "Admission Info",
    secondaryCtaLink: "/admission-info",
  },
];

// ============ Constants ============
const SPRING_CONFIG = {
  damping: 25,
  stiffness: 150,
  mass: 0.5,
};

const AUTOPLAY_DELAY = 6000;

// ============ Sub-Components ============
const MouseTrackingGradient = memo(() => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const springX = useSpring(mouseX, SPRING_CONFIG);
  const springY = useSpring(mouseY, SPRING_CONFIG);
  const reduceMotion = useReducedMotion();

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!containerRef.current || reduceMotion) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left - rect.width / 2);
      mouseY.set(e.clientY - rect.top - rect.height / 2);
    },
    [mouseX, mouseY, reduceMotion],
  );

  const gradientX = useTransform(springX, (x) => x ?? 0);
  const gradientY = useTransform(springY, (y) => y ?? 0);

  const background = useTransform(
    [gradientX, gradientY],
    ([latestX, latestY]) =>
      `radial-gradient(circle at ${latestX}px ${latestY}px, rgba(16, 185, 129, 0.15), transparent 80%)`,
  );

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="absolute inset-0 overflow-hidden bg-[#07130F]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#07130F] via-[#0A1A13] to-[#0C1A14]" />
      <motion.div
        className="absolute inset-0"
        style={{
          background: background,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      {!reduceMotion && (
        <>
          <motion.div
            animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-emerald-500/30 blur-sm"
          />
          <motion.div
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute top-1/3 right-1/3 w-3 h-3 rounded-full bg-emerald-400/20 blur-sm"
          />
        </>
      )}
    </div>
  );
});

MouseTrackingGradient.displayName = "MouseTrackingGradient";

const SlideContent = memo(({ slide }: { slide: Slide; slideIndex: number }) => {
  const reduceMotion = useReducedMotion();

  if (slide.type === "brand") {
    return (
      <div className="flex flex-col items-center justify-center text-center">
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            delay: 0.2,
            duration: 1,
            type: "spring",
            ...SPRING_CONFIG,
          }}
          className="relative flex flex-col items-center"
        >
          <motion.div
            animate={
              reduceMotion
                ? {}
                : {
                    boxShadow: [
                      "0 0 40px rgba(16,185,129,0.2)",
                      "0 0 80px rgba(16,185,129,0.4)",
                      "0 0 40px rgba(16,185,129,0.2)",
                    ],
                  }
            }
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-28 h-28 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full p-2 bg-white/10 backdrop-blur-md border border-white/20 mb-6 md:mb-8 overflow-hidden"
          >
            <Image
              src={slide.image}
              alt="Al-Iman School Logo"
              width={192}
              height={192}
              className="w-full h-full object-cover rounded-full"
              priority
            />
            <div className="absolute inset-0 rounded-full ring-2 ring-emerald-500/30" />
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-emerald-500/20 to-transparent animate-spin-slow" />
          </motion.div>

          <motion.h1
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.35,
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-space text-3xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight leading-tight"
          >
            Al-Iman School & College
          </motion.h1>

          <motion.p
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 md:mt-6 text-emerald-400 font-medium text-sm md:text-xl tracking-wide flex items-center gap-2"
          >
            <Sparkles size={18} className="animate-pulse" />
            {slide.subTagline}
          </motion.p>

          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.65,
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link
              href="/admissions"
              className="group flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-8 py-4 rounded-full transition-all shadow-lg shadow-emerald-900/40 text-sm md:text-base hover:shadow-emerald-800/50 hover:scale-105"
            >
              Apply for Admission
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              href="/About"
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full backdrop-blur-md border border-white/20 transition-all text-sm md:text-base hover:scale-105"
            >
              Learn More
            </Link>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl">
      {/* Slide Title */}
      <motion.h1
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="font-space text-3xl md:text-5xl lg:text-7xl font-bold text-white leading-[1.15] mb-4 md:mb-6 tracking-tight"
      >
        {slide.title} <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-400">
          {slide.highlight}
        </span>
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-white/80 text-sm md:text-xl max-w-2xl font-normal mb-6 md:mb-8 leading-relaxed"
      >
        {slide.desc}
      </motion.p>

      {/* CTA & Stats Wrapper */}
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          {slide.ctaLink && (
            <Link
              href={slide.ctaLink}
              className="group inline-flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-full transition-all shadow-lg shadow-emerald-900/50 text-sm md:text-base hover:shadow-emerald-800/50 hover:scale-105"
            >
              {slide.ctaText}
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          )}
          {slide.secondaryCtaLink && (
            <Link
              href={slide.secondaryCtaLink}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full backdrop-blur-md border border-white/20 transition-all text-sm md:text-base hover:scale-105"
            >
              {slide.secondaryCtaText}
            </Link>
          )}
        </div>

        {slide.stats && (
          <div className="flex gap-6 md:gap-8 border-t md:border-t-0 md:border-l border-white/15 pt-4 md:pt-0 md:pl-8">
            {slide.stats.map((stat, i) => (
              <div key={i} className="flex items-start gap-3">
                {stat.icon && (
                  <div className="p-2 rounded-lg bg-emerald-500/10">
                    <stat.icon size={20} className="text-emerald-400" />
                  </div>
                )}
                <div>
                  <p className="text-xl md:text-4xl font-bold text-white tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-[10px] md:text-[11px] uppercase tracking-wider text-emerald-400/80 font-medium mt-1">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
});

SlideContent.displayName = "SlideContent";

// ============ Main Component ============
export default function SchoolHero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const reduceMotion = useReducedMotion();

  const startTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    if (!isPaused && !reduceMotion) {
      intervalRef.current = setInterval(() => {
        setDirection(1);
        setCurrent((prev) => (prev + 1) % slides.length);
      }, AUTOPLAY_DELAY);
    }
  }, [isPaused, reduceMotion]);

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    startTimer();
  }, [startTimer]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    startTimer();
  }, [startTimer]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  // Autoplay timer
  useEffect(() => {
    startTimer();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [startTimer]);

  const currentSlide = slides[current];

  return (
    <section
      className="relative min-h-screen lg:min-h-[94vh] w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="School hero carousel"
    >
      <div className="relative h-full min-h-screen lg:min-h-[94vh] w-full lg:w-[98%] lg:mx-auto lg:mt-[2vh] lg:rounded-[20px] overflow-hidden">
        {/* Background Layer */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`bg-${current}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {currentSlide.type === "brand" ? (
              <MouseTrackingGradient />
            ) : (
              <div className="relative h-full w-full overflow-hidden">
                <motion.div
                  initial={reduceMotion ? { scale: 1 } : { scale: 1.15 }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : 7,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentSlide.image}
                    alt="Al-Iman School & College"
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/70" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/20 to-transparent" />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Content Layer (Added Top Padding for Fixed Navbar Space) */}
        <div className="relative z-10 h-full w-full flex items-center justify-center pt-28 pb-16 md:pt-36 lg:pt-40 lg:pb-20">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`content-${current}`}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -50 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full px-6 md:px-12 lg:px-24"
            >
              <SlideContent slide={currentSlide} slideIndex={current} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <motion.button
          onClick={handlePrev}
          whileHover={reduceMotion ? {} : { scale: 1.1 }}
          whileTap={reduceMotion ? {} : { scale: 0.9 }}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </motion.button>
        <motion.button
          onClick={handleNext}
          whileHover={reduceMotion ? {} : { scale: 1.1 }}
          whileTap={reduceMotion ? {} : { scale: 0.9 }}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500"
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </motion.button>

        {/* Slide Counter */}
        <div className="absolute top-28 right-8 z-20 hidden md:flex items-center gap-2 text-white/60">
          <span className="text-2xl font-bold text-white">
            {String(current + 1).padStart(2, "0")}
          </span>
          <span className="text-sm">
            / {String(slides.length).padStart(2, "0")}
          </span>
        </div>

        {/* Top Progress Line */}
        {!reduceMotion && !isPaused && (
          <motion.div
            key={`bar-${current}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: AUTOPLAY_DELAY / 1000, ease: "linear" }}
            className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 origin-left z-30"
          />
        )}
      </div>
    </section>
  );
}
