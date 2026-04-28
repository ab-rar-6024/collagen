'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  AnimatePresence,
} from 'framer-motion';

// ─── Config ────────────────────────────────────────────────────────────────
const TOTAL_FRAMES    = 121;  // ← updated to 121
const SCROLL_SECTIONS = 8;
const FRAME_PATH      = '/frame'; // ← your folder name

const FRAMES = Array.from({ length: TOTAL_FRAMES }, (_, i) =>
  `${FRAME_PATH}/ezgif-frame-${String(i + 1).padStart(3, '0')}.png`
);

const PHASES = [
  {
    range: [0, 0.20] as [number, number],
    eyebrow: 'Structural Nutrition',
    heading: (
      <>
        You&apos;ve fed
        <br />
        your muscles.
        <br />
        <em className="italic text-gold">Not your structure.</em>
      </>
    ),
    body: '30% of your body is collagen. Modern diets barely replace any of it.',
    showCtas: true,
    showStats: true,
    showTrust: true,
  },
  {
    range: [0.25, 0.43] as [number, number],
    eyebrow: 'The Science',
    heading: (
      <>
        Collagen is the
        <br />
        architecture
        <br />
        <em className="italic text-gold">of everything.</em>
      </>
    ),
    body: 'Tendons, joints, skin, bone — all built from Type I & III collagen peptides your body can no longer synthesise alone.',
    showCtas: false,
    showStats: false,
    showTrust: false,
  },
  {
    range: [0.48, 0.66] as [number, number],
    eyebrow: 'The Source',
    heading: (
      <>
        Nitta Gelatin.
        <br />
        Japan&apos;s most
        <br />
        <em className="italic text-gold">trusted source.</em>
      </>
    ),
    body: 'Every batch third-party tested. Hydrolyzed for maximum bioavailability. FSSAI registered.',
    showCtas: false,
    showStats: false,
    showTrust: false,
  },
  {
    range: [0.71, 0.90] as [number, number],
    eyebrow: 'Your Protocol',
    heading: (
      <>
        10g daily.
        <br />
        Results in
        <br />
        <em className="italic text-gold">8 weeks.</em>
      </>
    ),
    body: 'Clinically studied dosage. Dissolves in any liquid. Unflavoured. No fillers, no compromise.',
    showCtas: true,
    showStats: false,
    showTrust: false,
  },
];

const primaryCta = [
  'group inline-flex items-center gap-3',
  'bg-pine text-bone px-8 py-4 rounded-full',
  'text-xs font-medium tracking-[0.22em] uppercase',
  'hover:bg-pine-light transition-all duration-300',
  'hover:scale-[1.03] active:scale-[0.97]',
].join(' ');

const secondaryCta = [
  'inline-flex items-center gap-2 text-pine',
  'text-xs tracking-[0.18em] uppercase',
  'hover:text-gold transition-colors duration-300',
].join(' ');

export default function Hero() {
  const sectionRef  = useRef<HTMLElement>(null);
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const imagesRef   = useRef<(HTMLImageElement | null)[]>(Array(TOTAL_FRAMES).fill(null));
  const targetFrame = useRef(0);
  const currentF    = useRef(0);

  const [displayFrame, setDisplayFrame] = useState(0);
  const [loadedCount,  setLoadedCount]  = useState(0);
  const [canvasReady,  setCanvasReady]  = useState(false);
  const [activePhase,  setActivePhase]  = useState(0);
  const [scrollVal,    setScrollVal]    = useState(0);

  const loaded  = loadedCount === TOTAL_FRAMES;
  const loadPct = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  // ── Scroll ────────────────────────────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target:  sectionRef,
    offset:  ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping:   18,
    restDelta: 0.001,
  });

  const canvasO    = useTransform(scrollYProgress, [0, 0.03, 0.97, 1], [0, 1, 1, 0]);
  const productO   = useTransform(scrollYProgress, [0, 0.06], [1, 0]);
  const overlayO   = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [1, 0.65, 0.65, 1]);
  const scrollCueO = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setScrollVal(v);

    targetFrame.current = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.floor(v * TOTAL_FRAMES))
    );

    // Find which phase is active
    let found = -1;
    for (let i = 0; i < PHASES.length; i++) {
      if (v >= PHASES[i].range[0] && v <= PHASES[i].range[1]) {
        found = i;
        break;
      }
    }
    if (found === -1) {
      for (let i = PHASES.length - 1; i >= 0; i--) {
        if (v > PHASES[i].range[1]) {
          found = i;
          break;
        }
      }
    }
    setActivePhase(found === -1 ? 0 : found);
  });

  // ── Preload all 121 frames ────────────────────────────────────────────────
  useEffect(() => {
    let count = 0;
    FRAMES.forEach((src, i) => {
      const img  = new window.Image();
      const done = () => {
        imagesRef.current[i] = img;
        count++;
        setLoadedCount(count);
      };
      img.onload  = done;
      img.onerror = done;
      img.src     = src;
    });
  }, []);

  // ── Draw frame ────────────────────────────────────────────────────────────
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img    = imagesRef.current[Math.round(index)];
    if (!canvas || !img || !img.naturalWidth) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
      canvas.width  = img.naturalWidth;
      canvas.height = img.naturalHeight;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);

    // Mask watermark bottom-right
    const ww = canvas.width;
    const wh = canvas.height;
    const g  = ctx.createLinearGradient(ww - 220, wh - 70, ww, wh);
    g.addColorStop(0, 'rgba(245,242,235,0)');
    g.addColorStop(1, 'rgba(245,242,235,0.98)');
    ctx.fillStyle = g;
    ctx.fillRect(ww - 220, wh - 70, 220, 70);

    if (!canvasReady) setCanvasReady(true);
  }, [canvasReady]);

  // ── rAF loop ──────────────────────────────────────────────────────────────
  useEffect(() => {
    let animId: number;
    const tick = () => {
      currentF.current += (targetFrame.current - currentF.current) * 0.18;
      const snapped = Math.round(currentF.current);
      if (snapped !== displayFrame) {
        setDisplayFrame(snapped);
        drawFrame(snapped);
      }
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawFrame]);

  const phase        = PHASES[activePhase];
  const phaseVisible = scrollVal >= phase.range[0] && scrollVal <= phase.range[1];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative"
      style={{ height: `${SCROLL_SECTIONS * 100}dvh` }}
      aria-label="Hero — Structural Nutrition"
    >
      <div
        className="sticky top-0 left-0 w-full overflow-hidden"
        style={{ height: '100dvh' }}
      >

        {/* ── Base bone color — never exposes white/black ── */}
        <div
          className="absolute inset-0 z-0"
          style={{ background: 'rgb(245,242,235)' }}
        />

        {/* ── Static product image (visible at scroll = 0) ── */}
        <motion.div
          className="absolute inset-0 z-[1]"
          style={{ opacity: productO }}
        >
          <Image
            src="/product-hero.jpeg"
            alt="Realis Collagen Peptides"
            fill
            priority
            sizes="100vw"
            className="object-contain object-center"
            quality={95}
          />
        </motion.div>

        {/* ── Canvas — full bleed scroll animation ── */}
        <motion.div
          className="absolute inset-0 z-[2] flex items-center justify-center"
          style={{ opacity: canvasO }}
        >
          <canvas
            ref={canvasRef}
            aria-hidden
            style={{
              width:      '100%',
              height:     '100%',
              objectFit:  'contain',
              background: 'transparent',
              display:    'block',
            }}
          />
        </motion.div>

        {/* ── Vignette overlay — bone radial, keeps text readable ── */}
        <motion.div
          className="absolute inset-0 z-[3] pointer-events-none"
          style={{
            opacity: overlayO,
            background: [
              'radial-gradient(',
              'ellipse 70% 100% at 12% 50%,',
              'rgba(245,242,235,1.0) 0%,',
              'rgba(245,242,235,0.85) 30%,',
              'rgba(245,242,235,0.40) 60%,',
              'rgba(245,242,235,0.0) 100%',
              ')',
            ].join(' '),
          }}
        />

        {/* ── Bottom fade ── */}
        <div
          className="absolute inset-x-0 bottom-0 h-48 z-[4] pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(245,242,235,0.85) 0%, transparent 100%)',
          }}
        />

        {/* ── Load progress bar ── */}
        {!loaded && (
          <div className="absolute top-0 left-0 right-0 h-[2px] z-50">
            <div
              className="h-full transition-[width] duration-150 ease-linear"
              style={{
                width:      `${loadPct}%`,
                background: 'rgba(184,151,74,0.7)',
              }}
            />
          </div>
        )}

        {/* ══════════════════════════════════════════
            COPY — scroll-driven phases
        ══════════════════════════════════════════ */}
        <div className="absolute inset-0 z-[10] flex items-center w-full px-6 md:px-16 lg:px-24">
          <div className="max-w-[1280px] mx-auto w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase}
                initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                animate={{
                  opacity: phaseVisible ? 1 : 0,
                  y:       phaseVisible ? 0 : -20,
                  filter:  phaseVisible ? 'blur(0px)' : 'blur(5px)',
                }}
                exit={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-[500px]"
              >
                {/* Eyebrow */}
                <div className="flex items-center gap-3 mb-6">
                  <motion.span
                    className="block h-[1px] bg-gold"
                    initial={{ width: 0 }}
                    animate={{ width: 32 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                  />
                  <span className="text-gold text-[10px] tracking-[0.32em] uppercase font-sans">
                    {phase.eyebrow}
                  </span>
                </div>

                {/* Heading */}
                <h2
                  className="font-display leading-[1.04] tracking-[-0.03em] text-pine"
                  style={{ fontSize: 'clamp(2.4rem, 6vw, 4.8rem)' }}
                >
                  {phase.heading}
                </h2>

                {/* Body */}
                <p className="mt-5 font-sans font-light text-[15px] leading-relaxed text-charcoal/70 max-w-[38ch]">
                  {phase.body}
                </p>

                {/* CTAs */}
                {phase.showCtas && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.6 }}
                    className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                  >
                    <a href="#order" className={primaryCta}>
                      {activePhase === 0 ? 'Start Structural Nutrition' : 'Order Realis Now'}
                      <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                    {activePhase === 0 && (
                      <a href="#science" className={secondaryCta}>
                        Understand the science
                        <span className="block w-6 h-[1px] bg-current" />
                      </a>
                    )}
                  </motion.div>
                )}

                {/* Trust signal */}
                {phase.showTrust && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-4 flex items-center gap-2"
                  >
                    <CheckIcon />
                    <span className="text-[11px] font-sans font-medium text-pine/55 tracking-wide">
                      Sourced from Nitta Gelatin · Third-party tested per batch · FSSAI registered
                    </span>
                  </motion.div>
                )}

                {/* Micro stats */}
                {phase.showStats && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="mt-10 pt-6 border-t border-pine/10 grid grid-cols-3 gap-4"
                  >
                    {[
                      { n: '18g',        label: 'Protein per serving' },
                      { n: 'Type I+III', label: 'Collagen peptides'   },
                      { n: '100%',       label: 'Bovine sourced'      },
                    ].map(({ n, label }) => (
                      <div key={label}>
                        <div className="font-display text-2xl text-pine leading-none">{n}</div>
                        <div className="text-[10px] text-pine/50 mt-1.5 leading-snug">{label}</div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            HUD chrome
        ══════════════════════════════════════════ */}

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          style={{ opacity: scrollCueO }}
          className="absolute bottom-8 left-6 md:left-16 z-40 flex items-center gap-3"
          aria-hidden
        >
          <div
            className="w-12 h-[1px] relative overflow-hidden"
            style={{ background: 'rgba(30,50,40,0.15)' }}
          >
            <motion.div
              className="absolute inset-y-0 left-0"
              style={{ width: '40%', background: 'rgba(184,151,74,0.8)' }}
              animate={{ x: ['-100%', '300%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            />
          </div>
          <span
            className="text-[10px] tracking-[0.28em] uppercase font-sans"
            style={{ color: 'rgba(30,50,40,0.35)' }}
          >
            Scroll to explore
          </span>
        </motion.div>

        {/* Phase indicator dots */}
        <div
          className="absolute right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2"
          aria-hidden
        >
          {PHASES.map((p, i) => {
            const isActive = scrollVal >= p.range[0] && scrollVal <= p.range[1];
            return (
              <motion.div
                key={i}
                animate={{
                  height:  isActive ? 20 : 6,
                  opacity: isActive ? 1  : 0.25,
                }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                style={{
                  width:        2,
                  borderRadius: 2,
                  background:   isActive
                    ? 'rgba(184,151,74,1)'
                    : 'rgba(30,50,40,0.4)',
                }}
              />
            );
          })}
        </div>

        {/* Bottom progress line */}
        <div
          className="absolute bottom-0 left-0 right-0 z-40"
          style={{ height: 1, background: 'rgba(30,50,40,0.06)' }}
        >
          <motion.div
            style={{
              position:        'absolute',
              inset:           0,
              scaleX:          smoothProgress,
              transformOrigin: '0 0',
              background:      'rgba(184,151,74,0.45)',
            }}
          />
        </div>

      </div>
    </section>
  );
}

function ArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={className}>
      <path
        d="M1 7h12M8 2l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0 text-gold">
      <circle cx="6" cy="6" r="5.5" stroke="currentColor" strokeOpacity="0.4" />
      <path
        d="M3.5 6l1.8 1.8L8.5 4.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}