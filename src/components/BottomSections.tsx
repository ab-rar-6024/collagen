'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

// ─── Testimonials ─────────────────────────────────────────────────────────────

const testimonials = [
  {
    id: 't1',
    name: 'Kavitha Nair',
    age: 38,
    city: 'Bengaluru',
    outcome: 'Knee pain reduced significantly',
    duration: '8 weeks',
    quote: 'I train 5 days a week. After 35 my knee recovery was terrible. By week 6 of Realis I stopped reaching for ibuprofen on rest days. That\'s the only metric I care about.',
    tag: 'Active lifestyle',
  },
  {
    id: 't2',
    name: 'Rohan Mehta',
    age: 44,
    city: 'Mumbai',
    outcome: 'Morning joint stiffness resolved',
    duration: '12 weeks',
    quote: 'My doctor suggested collagen but I was sceptical of the beauty-brand version. Realis reads like a science paper. Three months in — wrist and shoulder stiffness are materially better.',
    tag: 'Professional',
  },
  {
    id: 't3',
    name: 'Priya Sundaram',
    age: 52,
    city: 'Chennai',
    outcome: 'Gut comfort improved',
    duration: '6 weeks',
    quote: 'I started for joint support but noticed my digestion improved first. Made sense when I read about glycine and gut lining. The science here is honest. Not inflated.',
    tag: 'Long-term user',
  },
  {
    id: 't4',
    name: 'Aditya Srinivas',
    age: 31,
    city: 'Hyderabad',
    outcome: 'Faster tendon recovery',
    duration: '10 weeks',
    quote: 'I lift seriously. Added Realis for tendon support — not vanity. Elbow tendinopathy that bothered me for a year has quieted down. I am consistent; I cannot attribute this to anything else.',
    tag: 'Strength athlete',
  },
];

function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="about"
      className="bg-warm-stone py-24 md:py-36"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="block text-gold text-[10px] tracking-[0.3em] uppercase mb-6 font-sans"
            >
              Use Case Stories
            </motion.span>
            <motion.h2
              id="testimonials-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.2rem,5vw,4rem)] text-pine leading-[1.05]"
            >
              Real outcomes.
              <br />
              <em className="italic text-pine/50">Timed precisely.</em>
            </motion.h2>
          </div>
          <p className="font-sans font-light text-sm text-charcoal/50 max-w-[36ch] md:pb-1">
            These are unfiltered accounts. Outcomes vary. We do not make therapeutic claims.
          </p>
        </div>

        {/* Selector tabs */}
        <div className="flex gap-2 flex-wrap mb-10">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              id={`testimonial-tab-${i}`}
              onClick={() => setActive(i)}
              className={`px-5 py-2.5 rounded-full text-xs font-sans font-medium tracking-wide transition-all duration-300 ${
                active === i
                  ? 'bg-pine text-bone'
                  : 'border border-pine/20 text-pine/60 hover:border-pine/40 hover:text-pine'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* Active testimonial */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-start"
          >
            <div>
              {/* Pull quote */}
              <blockquote className="font-display text-[clamp(1.4rem,3.5vw,2.4rem)] text-pine leading-snug tracking-tight italic mb-8">
                &ldquo;{testimonials[active].quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                {/* Avatar placeholder — initials */}
                <div className="w-10 h-10 rounded-full bg-pine/10 flex items-center justify-center">
                  <span className="font-sans font-semibold text-pine text-sm">
                    {testimonials[active].name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-sans font-medium text-pine text-sm">{testimonials[active].name}</p>
                  <p className="font-sans font-light text-xs text-charcoal/50">
                    {testimonials[active].age} · {testimonials[active].city} · {testimonials[active].tag}
                  </p>
                </div>
              </div>
            </div>

            {/* Outcome card */}
            <div className="flex-shrink-0 border border-pine/12 rounded-2xl p-7 bg-bone min-w-[200px]">
              <div className="text-[10px] tracking-[0.25em] text-gold uppercase font-sans mb-4">
                Reported Outcome
              </div>
              <p className="font-sans font-semibold text-pine text-base leading-snug mb-1">
                {testimonials[active].outcome}
              </p>
              <p className="font-sans font-light text-xs text-charcoal/50">
                after {testimonials[active].duration}
              </p>
              <div className="mt-5 pt-5 border-t border-pine/10">
                <p className="text-[10px] text-charcoal/35 leading-relaxed font-sans">
                  Individual results vary. Not a medical claim.
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

// ─── FAQ Section ──────────────────────────────────────────────────────────────

const faqs = [
  {
    q: 'Why bovine collagen and not marine?',
    a: 'Bovine collagen provides Type I and Type III — the two collagen types that form the majority of structural tissue in humans: tendons, ligaments, cartilage, gut lining, bone matrix, and skin. Marine collagen provides mainly Type I. For structural nutrition, bovine is the broader intervention.',
  },
  {
    q: 'How is this different from whey protein?',
    a: 'Whey is an excellent muscle protein — high in leucine and branched-chain amino acids. It does not contain meaningful hydroxyproline. Your connective tissue is collagen-dependent, not leucine-dependent. Whey and Realis serve different biological purposes. They are not substitutes.',
  },
  {
    q: 'When should I expect to notice effects?',
    a: 'Tissue remodelling is slow by biology. Research shows measurable changes in collagen synthesis at 4–8 weeks, with continued improvement through 12–24 weeks. Joint pain outcomes trend at 8–12 weeks. There is no honest version that promises faster results.',
  },
  {
    q: 'Is it safe for daily use long-term?',
    a: 'Collagen is food-derived protein. It has been consumed by humans in the form of bone broth, cartilage, and connective tissue for millennia. Supplemental hydrolyzed collagen has a strong safety record in clinical literature with no documented adverse effects at 15–20g per day.',
  },
  {
    q: 'Why bovine and not plant-based?',
    a: 'Collagen is an animal-specific structural protein. Plants do not produce collagen. "Plant-based collagen" products typically contain vitamin C and amino acid precursors — they support endogenous synthesis but do not deliver collagen directly. We believe in stating this clearly.',
  },
  {
    q: 'Is this compliant with FSSAI regulations?',
    a: 'Yes. Realis is FSSAI registered. All claims on packaging and marketing are within approved FSSAI nutraceutical guidelines. We do not make disease, treatment, or cure claims. Our COA is available per batch via QR code on the packaging.',
  },
];

function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="bg-bone py-24 md:py-36"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12 md:gap-20">
          {/* Sticky label */}
          <div className="lg:sticky lg:top-32 self-start">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="block text-gold text-[10px] tracking-[0.3em] uppercase mb-6 font-sans"
            >
              FAQ
            </motion.span>
            <motion.h2
              id="faq-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2rem,4.5vw,3.8rem)] text-pine leading-[1.05]"
            >
              Honest
              <br />
              answers.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-5 font-sans font-light text-sm text-charcoal/55 leading-relaxed max-w-[32ch]"
            >
              We do not avoid difficult questions. Every answer is mechanistically grounded.
            </motion.p>
          </div>

          {/* Accordion */}
          <div className="divide-y divide-pine/10">
            {faqs.map((faq, i) => (
              <FAQRow
                key={i}
                faq={faq}
                index={i}
                isOpen={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQRow({
  faq, index, isOpen, onToggle,
}: {
  faq: (typeof faqs)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.07 }}
    >
      <button
        id={`faq-item-${index}`}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-6 py-6 text-left group focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className={`font-sans font-medium text-[15px] leading-snug transition-colors duration-300 ${
          isOpen ? 'text-pine' : 'text-charcoal/80 group-hover:text-pine'
        }`}>
          {faq.q}
        </span>
        <span className={`shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'border-pine bg-pine text-bone rotate-45' : 'border-pine/25 text-pine/40 group-hover:border-pine/50'
        }`}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 font-sans font-light text-sm text-charcoal/60 leading-relaxed max-w-[54ch]">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Order / CTA Section ──────────────────────────────────────────────────────

function OrderSection() {
  return (
    <section
      id="order"
      className="bg-pine py-24 md:py-36 relative overflow-hidden"
      aria-labelledby="order-heading"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 0%, #B89B5E 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 items-center">
          {/* Copy */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="block text-gold text-[10px] tracking-[0.3em] uppercase mb-6 font-sans"
            >
              Start Today
            </motion.span>
            <motion.h2
              id="order-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.4rem,6vw,5rem)] text-bone leading-[1.03]"
            >
              Start your structural
              <br />
              <em className="italic text-gold">nutrition today.</em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mt-7 font-sans font-light text-[15px] text-bone/60 leading-relaxed max-w-[44ch]"
            >
              Connective tissue remodelling takes time. The best decision is the one
              you make consistently. One serving. Every day.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="mt-10 flex flex-col sm:flex-row items-start gap-4"
            >
              <a
                id="order-cta-primary"
                href="https://realis.in"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-gold text-pine px-9 py-4 rounded-full text-xs font-medium tracking-[0.22em] uppercase hover:bg-bone transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
              >
                Shop at realis.in
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-1 transition-transform duration-300">
                  <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="mailto:support@realis.in"
                className="inline-flex items-center gap-2 text-bone/60 hover:text-bone text-xs tracking-[0.18em] uppercase transition-colors duration-300 pt-4 sm:pt-0"
              >
                Questions? support@realis.in
              </a>
            </motion.div>
          </div>

          {/* Product spec card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="border border-white/12 rounded-2xl p-8 md:p-10 bg-pine-light/40"
          >
            <div className="text-[10px] tracking-[0.28em] text-gold uppercase font-sans mb-6">Product Specification</div>
            <div className="space-y-0 divide-y divide-white/10">
              {[
                ['Form',       'Hydrolyzed Bovine Collagen Peptides'],
                ['Type',       'Type I & Type III'],
                ['MW',         '2,000 – 5,000 Da'],
                ['Dose',       '10–15g per serving'],
                ['Serving',    'Mix in water, coffee, or food'],
                ['Certifications', 'FSSAI · GMP · Halal · Third-Party Tested'],
                ['Source',     'Nitta Gelatin, bovine grass-fed'],
                ['Additives',  'None — clean label'],
              ].map(([key, val]) => (
                <div key={key} className="flex items-start justify-between gap-4 py-3.5">
                  <span className="font-sans font-light text-[11px] text-bone/40 shrink-0">{key}</span>
                  <span className="font-sans font-medium text-[12px] text-bone text-right leading-snug">{val}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Marquee band ─────────────────────────────────────────────────────────────

const marqueeItems = [
  'Hydrolyzed Bovine Collagen', 'Type I & III Peptides',
  'Sourced from Nitta Gelatin', 'FSSAI Registered',
  'Third-Party Batch Tested', 'Structural Nutrition',
  'Hydrolyzed Bovine Collagen', 'Type I & III Peptides',
  'Sourced from Nitta Gelatin', 'FSSAI Registered',
  'Third-Party Batch Tested', 'Structural Nutrition',
];

function MarqueeBand() {
  return (
    <div className="py-5 bg-pine overflow-hidden border-y border-white/8">
      <motion.div
        animate={{ x: [0, '-50%'] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="flex whitespace-nowrap"
      >
        {marqueeItems.map((item, i) => (
          <span
            key={i}
            className="font-sans font-light text-[11px] tracking-[0.22em] text-bone/50 uppercase mr-0 shrink-0"
          >
            {item}
            <span className="inline-block mx-8 text-gold">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-bone border-t border-pine/10 py-12">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Wordmark */}
          <div className="flex flex-col leading-none text-pine">
            <span className="font-sans font-semibold text-sm tracking-[0.22em] uppercase">
              R REALIS
            </span>
            <span className="font-sans font-light text-[10px] tracking-[0.35em] uppercase mt-0.5 opacity-50">
              Nutrition
            </span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-x-8 gap-y-2" aria-label="Footer navigation">
            {['Science', 'Product', 'Evidence', 'FAQ', 'Contact'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-[11px] tracking-[0.18em] uppercase text-pine/40 hover:text-pine transition-colors duration-300"
              >
                {l}
              </a>
            ))}
          </nav>

          {/* Legal */}
          <div className="text-right">
            <p className="text-[11px] text-pine/35 leading-relaxed">
              © {new Date().getFullYear()} Medfits Private Limited, Chennai
            </p>
            <p className="text-[10px] text-pine/25 mt-1">
              realis.in · @Realisnutrition · Version 1.0 · 2025
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-8 border-t border-pine/8">
          <p className="font-sans font-light text-[10px] text-pine/30 leading-relaxed max-w-[80ch]">
            Not intended to diagnose, treat, cure, or prevent any disease. 
            All claims comply with FSSAI nutraceutical regulations. 
            Individual results vary. Consult your physician if you have a medical condition.
            FSSAI registration details available on packaging.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Default Export ────────────────────────────────────────────────────────────

export default function BottomSections() {
  return (
    <>
      <TestimonialsSection />
      <MarqueeBand />
      <FAQSection />
      <OrderSection />
      <Footer />
    </>
  );
}
