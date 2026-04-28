'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

// ─── 1. Problem Section ────────────────────────────────────────────────────────
// Pine Green bg — Bone White text. "What happens when collagen depletes"

const problemStats = [
  {
    num: '30%',
    label: 'of your body is collagen',
    body: 'It is the structural scaffolding in your joints, tendons, ligaments, skin, and gut lining. Not a cosmetic ingredient — a biological building block.',
  },
  {
    num: '28',
    label: 'The age when production begins declining',
    body: 'After your late twenties, your body produces progressively less of its own collagen. Diet alone does not compensate for the deficit.',
  },
  {
    num: '0g',
    label: 'Collagen in modern high-protein diets',
    body: 'Chicken breast, whey, lentils — none of them contain the glycine, proline, and hydroxyproline your connective tissue requires. They feed muscle. Not structure.',
  },
];

export function ProblemSection() {
  return (
    <section
      id="science"
      className="bg-pine py-24 md:py-36 overflow-hidden"
      aria-labelledby="problem-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-12 md:gap-20 mb-20 md:mb-28">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="block text-gold text-[10px] tracking-[0.3em] uppercase mb-6 font-sans"
            >
              The Problem
            </motion.span>
            <motion.h2
              id="problem-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.4rem,6vw,4.8rem)] text-bone leading-[1.05] tracking-tight"
            >
              Your diet has
              <br />
              <em className="italic text-gold">a structural gap.</em>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-sans font-light text-[15px] leading-relaxed text-bone/65 max-w-[52ch] self-end"
          >
            Modern nutrition obsesses over muscle protein and macronutrients. 
            It ignores the protein that makes up a third of your body — the one 
            that holds your joints together, supports your gut lining, and gives 
            your skin its structure. Collagen is a nutritional blind spot.
          </motion.p>
        </div>

        {/* Stats — divide-y line layout, no cards */}
        <div className="divide-y divide-white/10">
          {problemStats.map((s, i) => (
            <ProblemRow key={s.num} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemRow({
  stat,
  index,
}: {
  stat: (typeof problemStats)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-[160px_1fr_1.4fr] gap-4 md:gap-12 items-start"
    >
      <div className="font-display text-5xl md:text-6xl text-gold leading-none tracking-tight">
        {stat.num}
      </div>
      <div>
        <h3 className="font-sans font-semibold text-bone text-base leading-snug">
          {stat.label}
        </h3>
      </div>
      <p className="font-sans font-light text-sm leading-relaxed text-bone/60 max-w-[48ch]">
        {stat.body}
      </p>
    </motion.div>
  );
}


// ─── 2. Product Truth Section ──────────────────────────────────────────────────
// Bone White bg. Amino acids, sourcing transparency, certifications.

const aminoAcids = [
  { name: 'Glycine', pct: '33%', role: 'Primary structural amino acid. Supports joint cartilage and gut lining.' },
  { name: 'Proline', pct: '12%', role: 'Critical for collagen helix formation. Supports skin and tendon integrity.' },
  { name: 'Hydroxyproline', pct: '10%', role: 'Exclusive to collagen. Only present in meaningful quantities from collagen sources.' },
  { name: 'Alanine', pct: '11%', role: 'Supports connective tissue energy metabolism.' },
];

const certifications = [
  { label: 'FSSAI', sub: 'Registered' },
  { label: 'GMP', sub: 'Certified' },
  { label: 'Halal', sub: 'Certified' },
  { label: 'Heavy Metal', sub: 'Tested' },
  { label: 'Third-Party', sub: 'Batch tested' },
];

export function ProductSection() {
  return (
    <section
      id="product"
      className="bg-bone py-24 md:py-36"
      aria-labelledby="product-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="block text-gold text-[10px] tracking-[0.3em] uppercase mb-6 font-sans"
        >
          Product Truth
        </motion.span>

        {/* Split: heading left / sourcing right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 mb-20 items-start">
          <motion.h2
            id="product-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.2rem,5vw,4.2rem)] text-pine leading-[1.05]"
          >
            Sourced precisely.
            <br />
            <em className="italic text-gold/80">Formulated honestly.</em>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="space-y-5"
          >
            {/* Sourcing card — liquid glass bone */}
            <div className="rounded-2xl border border-pine/10 bg-warm-stone p-8">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="font-sans font-semibold text-pine text-sm">Nitta Gelatin</p>
                  <p className="font-sans font-light text-xs text-charcoal/60 mt-0.5">Primary supplier · Japan & India</p>
                </div>
                <span className="shrink-0 text-[10px] font-mono tracking-widest text-gold bg-pine/5 border border-pine/10 px-3 py-1.5 rounded-full">
                  VERIFIED SOURCE
                </span>
              </div>
              <p className="font-sans font-light text-sm text-charcoal/65 leading-relaxed">
                Nitta Gelatin is one of the world's foremost collagen manufacturers, 
                supplying pharmaceutical and medical-grade gelatin since 1918. 
                Our bovine collagen is hydrolyzed to 2,000–5,000 Da — 
                optimised for intestinal absorption.
              </p>
              <div className="mt-5 pt-5 border-t border-pine/8 flex items-center gap-3">
                <QRPlaceholder />
                <div>
                  <p className="font-sans text-xs text-pine font-medium">Scan for batch traceability</p>
                  <p className="font-sans text-[11px] text-charcoal/50 mt-0.5">Full COA available per order</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Amino acid profile — asymmetric 2-col zig layout */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-sans font-semibold text-pine text-base tracking-wide mb-8"
          >
            Amino Acid Profile
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 divide-pine/10 border border-pine/10 rounded-2xl overflow-hidden">
            {aminoAcids.map((aa, i) => (
              <AminoRow key={aa.name} aa={aa} index={i} last={i === aminoAcids.length - 1} total={aminoAcids.length} />
            ))}
          </div>
        </div>

        {/* Certifications row */}
        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-sans font-semibold text-pine text-base tracking-wide mb-6"
          >
            Certifications
          </motion.h3>
          <div className="flex flex-wrap gap-3">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                className="flex items-center gap-2.5 border border-pine/15 rounded-full px-5 py-2.5 bg-warm-stone"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                <span className="font-sans font-medium text-pine text-xs">{cert.label}</span>
                <span className="font-sans font-light text-[11px] text-pine/50">{cert.sub}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AminoRow({
  aa, index, last, total,
}: {
  aa: (typeof aminoAcids)[0];
  index: number;
  last: boolean;
  total: number;
}) {
  const isRight = index % 2 === 1;
  const isLastRow = index >= total - 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      className={`group p-7 md:p-8 hover:bg-sage/30 transition-colors duration-300 ${
        isRight && !isLastRow ? 'md:border-l md:border-b border-pine/10' :
        !isRight && !isLastRow ? 'md:border-b border-pine/10' :
        isRight ? 'md:border-l border-pine/10' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="font-sans font-semibold text-pine text-sm">{aa.name}</span>
        <span className="font-mono text-gold text-xl leading-none">{aa.pct}</span>
      </div>
      {/* Bar */}
      <div className="h-[2px] w-full bg-pine/8 rounded-full mb-4 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: aa.pct }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 + 0.3 }}
          className="h-full bg-gold rounded-full"
        />
      </div>
      <p className="font-sans font-light text-xs text-charcoal/55 leading-relaxed">{aa.role}</p>
    </motion.div>
  );
}

function QRPlaceholder() {
  // SVG QR-like placeholder
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" className="shrink-0 opacity-60">
      <rect width="40" height="40" rx="6" fill="#1F3A37" fillOpacity="0.08" />
      {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6].map(c => {
        const isCorner = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
        const rand = ((r * 7 + c) * 17 + 3) % 5;
        const filled = isCorner || rand < 3;
        return filled ? (
          <rect
            key={`${r}-${c}`}
            x={4 + c * 5}
            y={4 + r * 5}
            width="4"
            height="4"
            rx="0.5"
            fill="#1F3A37"
            fillOpacity="0.7"
          />
        ) : null;
      }))}
    </svg>
  );
}


// ─── 3. Science / Evidence Section ────────────────────────────────────────────
// Pine Green bg. 4 research references + mechanism.

const studies = [
  {
    ref: 'Shaw et al.',
    year: '2017',
    journal: 'American Journal of Clinical Nutrition',
    finding: 'Collagen peptide supplementation significantly increased collagen synthesis in tendons compared to placebo, with a dose-dependent response at 15g per day.',
    type: 'RCT',
  },
  {
    ref: 'Proksch et al.',
    year: '2014',
    journal: 'Skin Pharmacology & Physiology',
    finding: 'Oral collagen peptides significantly reduced skin aging markers including wrinkle depth and skin dryness after 8 weeks.',
    type: 'RCT',
  },
  {
    ref: 'Clark et al.',
    year: '2008',
    journal: 'Current Medical Research and Opinion',
    finding: 'Athletes supplementing with collagen hydrolysate reported significant reduction in joint pain at rest and during activity over 24 weeks.',
    type: 'RCT',
  },
  {
    ref: 'Daneault et al.',
    year: '2017',
    journal: 'Applied Physiology, Nutrition & Metabolism',
    finding: 'Hydrolyzed collagen stimulates chondrocytes to produce more extracellular matrix proteins, supporting cartilage homeostasis.',
    type: 'Review',
  },
];

export function ScienceSection() {
  return (
    <section
      id="evidence"
      className="bg-pine py-24 md:py-36"
      aria-labelledby="science-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-24">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="block text-gold text-[10px] tracking-[0.3em] uppercase mb-6 font-sans"
            >
              Evidence
            </motion.span>
            <motion.h2
              id="science-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.2rem,5vw,4.2rem)] text-bone leading-[1.05]"
            >
              The research
              <br />
              is settled.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans font-light text-[13px] text-bone/55 max-w-[40ch] md:pb-1"
          >
            Realis references only peer-reviewed research. Every claim is mechanistically grounded.
          </motion.p>
        </div>

        {/* Studies list — divide layout, no cards */}
        <div className="divide-y divide-white/10">
          {studies.map((s, i) => (
            <StudyRow key={s.ref} study={s} index={i} />
          ))}
        </div>

        {/* Mechanism callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="mt-16 md:mt-24 rounded-2xl border border-white/10 p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.8fr] gap-10 items-center">
            <div>
              <CollagenHelixSVG />
            </div>
            <div>
              <h3 className="font-sans font-semibold text-bone text-base mb-4">
                How Hydrolysis Changes Everything
              </h3>
              <p className="font-sans font-light text-sm text-bone/60 leading-relaxed max-w-[52ch]">
                Native collagen is a large triple-helix protein — it cannot be meaningfully absorbed intact.
                Hydrolysis cleaves it into di- and tri-peptides of 2,000–5,000 Da, small enough to pass
                through intestinal epithelium and be detected in blood as intact peptides. These signal
                fibroblasts to upregulate collagen synthesis. The mechanism is specific and documented.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StudyRow({ study, index }: { study: (typeof studies)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-[180px_1fr_auto] gap-4 md:gap-10 items-start group"
    >
      <div>
        <p className="font-sans font-medium text-bone text-sm">{study.ref}</p>
        <p className="font-mono text-gold text-xs mt-0.5">{study.year}</p>
        <span className="inline-block mt-2 text-[10px] tracking-widest text-pine bg-bone/10 border border-white/10 px-2.5 py-1 rounded-full">
          {study.type}
        </span>
      </div>
      <div>
        <p className="font-sans font-light text-[13px] text-bone/65 leading-relaxed max-w-[56ch]">
          {study.finding}
        </p>
      </div>
      <p className="font-sans text-[11px] text-bone/35 italic shrink-0 self-center hidden md:block max-w-[18ch] text-right">
        {study.journal}
      </p>
    </motion.div>
  );
}

function CollagenHelixSVG() {
  // Simplified collagen helix visualisation
  return (
    <svg viewBox="0 0 160 200" className="w-full max-w-[140px] mx-auto opacity-30" fill="none">
      {Array.from({ length: 12 }, (_, i) => {
        const y = 10 + i * 16;
        const offset = i % 2 === 0 ? 0 : 20;
        return (
          <g key={i}>
            <ellipse cx={80 + offset} cy={y} rx="36" ry="6" stroke="#B89B5E" strokeWidth="1" />
            {i < 11 && (
              <line x1={80 + offset} y1={y + 6} x2={80 + (offset === 0 ? 20 : 0)} y2={y + 10} stroke="#B89B5E" strokeWidth="0.8" strokeOpacity="0.5" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─── Default export ────────────────────────────────────────────────────────────
export default function ScrollSections() {
  return (
    <>
      <ProblemSection />
      <ProductSection />
      <ScienceSection />
    </>
  );
}
