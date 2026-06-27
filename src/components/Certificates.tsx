import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, CheckCircle2, Award, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  status: 'Completed' | 'Elite' | 'Verified' | string;
  image: string;
  link: string;
}

const CERTIFICATES_DATA: Certificate[] = [
  {
    id: 1,
    title: 'Meta React Basics',
    issuer: 'Meta',
    date: '2024',
    status: 'Completed',
    image: '/assets/certificates/Coursera React basics.png',
    link: '/assets/certificates/Coursera React basics.png',
  },
  {
    id: 2,
    title: 'Meta Advanced React',
    issuer: 'Meta',
    date: '2025',
    status: 'Completed',
    image: '/assets/certificates/Coursera Advanced react.png',
    link: '/assets/certificates/Coursera Advanced react.png',
  },
  {
    id: 3,
    title: 'JavaScript & Backend Development',
    issuer: 'Coursera',
    date: '2025',
    status: 'Completed',
    image: '/assets/certificates/Coursera JS.png',
    link: '/assets/certificates/Coursera JS.png',
  },
  {
    id: 4,
    title: 'System Design Through Verilog',
    issuer: 'NPTEL',
    date: '2024',
    status: 'Elite',
    image: '/assets/certificates/NPTEL System Design Through Verilog.png',
    link: '/assets/certificates/NPTEL System Design Through Verilog.png',
  },
  {
    id: 5,
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    date: '2024',
    status: 'Completed',
    image: '/assets/certificates/NPTEL-Cloud Computing.png',
    link: '/assets/certificates/NPTEL-Cloud Computing.png',
  },
  {
    id: 6,
    title: 'Industry 4.0 and Industrial IoT',
    issuer: 'NPTEL',
    date: '2024',
    status: 'Completed',
    image: '/assets/certificates/NPTEL Introduction to Industry 4.0 and Industrial Internet of Things.png',
    link: '/assets/certificates/NPTEL Introduction to Industry 4.0 and Industrial Internet of Things.png',
  },
  {
    id: 7,
    title: 'Fuzzy Sets and Logics',
    issuer: 'NPTEL',
    date: '2024',
    status: 'Completed',
    image: '/assets/certificates/NPTEL-Fuzzy Sets and Logics.png',
    link: '/assets/certificates/NPTEL-Fuzzy Sets and Logics.png',
  },
  {
    id: 8,
    title: 'Front-End Development - CSS',
    issuer: 'Great Learning',
    date: '2024',
    status: 'Completed',
    image: '/assets/certificates/Great Leaning Frontend development.png',
    link: '/assets/certificates/Great Leaning Frontend development.png',
  },
  {
    id: 9,
    title: 'Java Programming',
    issuer: 'IIT Bombay',
    date: '2023',
    status: 'Completed',
    image: '/assets/certificates/Java-IIT Bombay.png',
    link: '/assets/certificates/Java-IIT Bombay.png',
  },
  {
    id: 10,
    title: 'HackerRank CSS Basics',
    issuer: 'HackerRank',
    date: '2024',
    status: 'Verified',
    image: '/assets/certificates/HackerRank CSS Basics.png',
    link: '/assets/certificates/HackerRank CSS Basics.png',
  },
  {
    id: 11,
    title: 'HackerRank JavaScript Basics',
    issuer: 'HackerRank',
    date: '2024',
    status: 'Verified',
    image: '/assets/certificates/HackerRank Js basics.png',
    link: '/assets/certificates/HackerRank Js basics.png',
  },
  {
    id: 12,
    title: 'HackerRank JavaScript Intermediate',
    issuer: 'HackerRank',
    date: '2024',
    status: 'Verified',
    image: '/assets/certificates/HackerRank Js intermediate.png',
    link: '/assets/certificates/HackerRank Js intermediate.png',
  },
  {
    id: 13,
    title: 'HackerRank React Basics',
    issuer: 'HackerRank',
    date: '2024',
    status: 'Verified',
    image: '/assets/certificates/HackerRank React Basics.png',
    link: '/assets/certificates/HackerRank React Basics.png',
  },
  {
    id: 14,
    title: 'HackerRank Frontend React',
    issuer: 'HackerRank',
    date: '2024',
    status: 'Verified',
    image: '/assets/certificates/HackerRank Frontend React.png',
    link: '/assets/certificates/HackerRank Frontend React.png',
  },
  {
    id: 15,
    title: 'HackerRank Node.js Basics',
    issuer: 'HackerRank',
    date: '2024',
    status: 'Verified',
    image: '/assets/certificates/HackerRank Node basics.png',
    link: '/assets/certificates/HackerRank Node basics.png',
  },
  {
    id: 16,
    title: 'HackerRank Node.js Intermediate',
    issuer: 'HackerRank',
    date: '2024',
    status: 'Verified',
    image: '/assets/certificates/HackerRank NodeJs Intermediate.png',
    link: '/assets/certificates/HackerRank NodeJs Intermediate.png',
  },
  {
    id: 17,
    title: 'Linguaskill Speaking',
    issuer: 'Cambridge',
    date: '2024',
    status: 'CEFR B2',
    image: '/assets/certificates/LinguaSkill speaking.png',
    link: '/assets/certificates/LinguaSkill speaking.png',
  },
  {
    id: 18,
    title: 'Linguaskill Writing',
    issuer: 'Cambridge',
    date: '2024',
    status: 'CEFR B1',
    image: '/assets/certificates/LinguaSkill writing.png',
    link: '/assets/certificates/LinguaSkill writing.png',
  },
];

export const Certificates: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate>(CERTIFICATES_DATA[0]);
  const [mobileModalCert, setMobileModalCert] = useState<Certificate | null>(null);
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);

  const totalCompletedCount = CERTIFICATES_DATA.length;

  const getStatusBadge = (status: string) => {
    if (status === 'Elite') {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-none bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <Award className="w-2.5 h-2.5" />
          Elite
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-none bg-brand-green/10 text-brand-green border border-brand-green/20">
        <CheckCircle2 className="w-2.5 h-2.5" />
        {status}
      </span>
    );
  };

  // Lock background scroll when mobile lightbox modal is open
  useEffect(() => {
    if (mobileModalCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileModalCert]);

  const handleMobileNext = () => {
    setMobileActiveIdx((prev) => (prev + 1) % CERTIFICATES_DATA.length);
  };

  const handleMobilePrev = () => {
    setMobileActiveIdx((prev) => (prev - 1 + CERTIFICATES_DATA.length) % CERTIFICATES_DATA.length);
  };

  const currentMobileCert = CERTIFICATES_DATA[mobileActiveIdx];

  return (
    <section id="certificates" className="py-20 md:py-28 px-6 md:px-12 lg:px-20 bg-bg-primary border-t border-white/[0.06] relative z-10 overflow-hidden select-none">
      {/* Subtle background ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(47,107,69,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="w-full max-w-7xl mx-auto">
        {/* SECTION HEADER */}
        <div className="mb-10 md:mb-14">
          <span className="block text-[10px] font-bold tracking-[0.35em] text-brand-green uppercase mb-3 select-none">
            Certificates
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-black tracking-tight mb-4">
            Certifications & Learning
          </h2>
        </div>

        {/* ══════════════════════════════════════════
            DESKTOP & TABLET: MASTER-DETAIL SPLIT LAYOUT (>= 768px)
        ══════════════════════════════════════════ */}
        <div className="hidden md:grid md:grid-cols-12 gap-8 items-start">
          
          {/* ── LEFT COLUMN (35%): VERTICAL CERTIFICATE TITLE LIST (7 ITEMS VISIBLE) ── */}
          <div className="md:col-span-5 flex flex-col">
            {/* Count header */}
            <div className="flex items-center justify-between py-3 px-4 mb-2 border-b border-white/10 text-xs font-mono text-text-muted select-none">
              <span className="flex items-center gap-2 font-semibold text-white">
                <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                {totalCompletedCount} Certifications Earned
              </span>
              <span className="text-[10px] uppercase tracking-wider text-text-muted/50">
                Scroll for more
              </span>
            </div>

            {/* List Container */}
            <div className="flex flex-col h-[455px] overflow-y-auto pr-1.5 scrollbar-thin scrollbar-thumb-white/15 hover:scrollbar-thumb-brand-green/50">
              {CERTIFICATES_DATA.map((cert) => {
                const isSelected = selectedCert.id === cert.id;

                return (
                  <button
                    key={cert.id}
                    onClick={() => setSelectedCert(cert)}
                    className={`group relative w-full text-left p-3.5 transition-all duration-300 rounded-none border-b border-white/[0.05] cursor-pointer flex-shrink-0 ${
                      isSelected
                        ? 'bg-white/[0.05]'
                        : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    {/* Left Accent Highlight Bar */}
                    {isSelected && (
                      <motion.div
                        layoutId="certActiveBar"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-brand-green"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}

                    <div className="flex flex-col gap-1 pl-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs md:text-sm font-bold font-display tracking-tight transition-colors duration-300 truncate ${
                            isSelected
                              ? 'text-brand-green'
                              : 'text-white/80 group-hover:text-white'
                          }`}
                        >
                          {cert.title}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-text-muted/60 font-light pt-0.5">
                        <div className="flex items-center gap-1.5 truncate">
                          <span className="font-medium text-text-muted/80 truncate">
                            {cert.issuer}
                          </span>
                          <span>•</span>
                          <span>{cert.date}</span>
                        </div>
                        {getStatusBadge(cert.status)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── RIGHT COLUMN (65%): IMAGE PREVIEW ONLY ── */}
          <div className="md:col-span-7 flex flex-col pl-0 lg:pl-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCert.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                {/* Full Resolution Image Frame */}
                <div className="group relative w-full rounded-none overflow-hidden border border-white/10 bg-[#0c0c0e] shadow-[0_30px_70px_rgba(0,0,0,0.65)] flex items-center justify-center p-2 min-h-[455px] max-h-[580px]">
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    loading="lazy"
                    className="w-full max-h-[560px] object-contain object-center transition-transform duration-500 group-hover:scale-[1.02] pointer-events-none select-none"
                  />

                  {/* Top right floating quick link button */}
                  <a
                    href={selectedCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 w-10 h-10 rounded-none bg-black/60 border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-brand-green hover:border-brand-green transition-all duration-300 shadow-xl z-10"
                    title="Open Full Resolution Certificate"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* ══════════════════════════════════════════
            MOBILE: RE-ENGINEERED SHOWCASE CARD + LIGHTBOX (< 768px)
        ══════════════════════════════════════════ */}
        <div className="md:hidden flex flex-col gap-5">
          {/* Mobile Showcase Top Counter & Nav Controls */}
          <div className="flex items-center justify-between py-2 px-1 border-b border-white/10 text-xs font-mono text-text-muted">
            <span className="flex items-center gap-2 font-semibold text-white">
              <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
              {mobileActiveIdx + 1} / {totalCompletedCount} Certificates
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={handleMobilePrev}
                className="w-9 h-9 rounded-none bg-white/[0.04] border border-white/10 flex items-center justify-center text-white active:scale-95 transition-transform"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleMobileNext}
                className="w-9 h-9 rounded-none bg-white/[0.04] border border-white/10 flex items-center justify-center text-white active:scale-95 transition-transform"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Featured Mobile Certificate Showcase Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMobileCert.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4 bg-[#111116] border border-white/10 p-4 rounded-none shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold tracking-wider text-brand-green uppercase block">
                    {currentMobileCert.issuer} — {currentMobileCert.date}
                  </span>
                  <h3 className="text-lg font-bold font-display text-white mt-0.5">
                    {currentMobileCert.title}
                  </h3>
                </div>
                {getStatusBadge(currentMobileCert.status)}
              </div>

              {/* Clickable Image Preview Box */}
              <div
                onClick={() => setMobileModalCert(currentMobileCert)}
                className="group relative w-full bg-[#08080a] border border-white/10 p-2 flex items-center justify-center min-h-[240px] max-h-[340px] cursor-pointer overflow-hidden"
              >
                <img
                  src={currentMobileCert.image}
                  alt={currentMobileCert.title}
                  className="w-full max-h-[320px] object-contain pointer-events-none"
                />

                {/* Inspect Overlay Prompt */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-opacity duration-300 flex items-center justify-center gap-2 text-white text-xs font-semibold uppercase tracking-wider">
                  <Maximize2 className="w-4 h-4 text-brand-green" />
                  <span>Tap to Inspect</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-1">
                <button
                  onClick={() => setMobileModalCert(currentMobileCert)}
                  className="flex-1 inline-flex items-center justify-center gap-2 text-xs font-semibold text-white bg-white/[0.06] border border-white/15 py-2.5 rounded-none active:bg-white/10 transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-brand-green" />
                  <span>Inspect View</span>
                </button>

                <a
                  href={currentMobileCert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 text-xs font-semibold text-white bg-brand-green py-2.5 rounded-none active:bg-brand-green-hover transition-colors"
                >
                  <span>Open File</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* ══════════════════════════════════════════
          MOBILE FULLSCREEN LIGHTBOX MODAL (< 768px)
      ══════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileModalCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 select-none pointer-events-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between pt-2 px-2 z-10">
              <div>
                <span className="text-[10px] font-mono text-brand-green uppercase tracking-wider block">
                  {mobileModalCert.issuer}
                </span>
                <h4 className="text-sm font-bold text-white truncate max-w-[240px]">
                  {mobileModalCert.title}
                </h4>
              </div>
              <button
                onClick={() => setMobileModalCert(null)}
                className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white active:scale-95 transition-transform"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Image Display */}
            <div className="flex-1 flex items-center justify-center p-2 my-auto overflow-auto">
              <img
                src={mobileModalCert.image}
                alt={mobileModalCert.title}
                className="w-full max-h-[75vh] object-contain rounded-none shadow-2xl"
              />
            </div>

            {/* Bottom Controls */}
            <div className="pb-4 px-2 flex items-center justify-between border-t border-white/10 pt-4 z-10">
              <span className="text-xs font-mono text-white/50">
                Full Resolution View
              </span>
              <a
                href={mobileModalCert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-brand-green px-4 py-2.5 rounded-none"
              >
                <span>Open Original File</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
