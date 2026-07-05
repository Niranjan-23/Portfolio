import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ExternalLink } from 'lucide-react';
import trvlclkVideo from '../assets/projects/Trvlclk.mp4';
import microplasticsVideo from '../assets/projects/microplastics.mp4';
import solaVideo from '../assets/projects/sola.mp4';
import admeVideo from '../assets/projects/adtomeme.mp4';

gsap.registerPlugin(ScrollTrigger);

/* ────────────────────────────────────────────────
   Icons
──────────────────────────────────────────────── */
const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
    strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

/* ────────────────────────────────────────────────
   Data
──────────────────────────────────────────────── */
interface Project {
  id: number;
  category: string;
  year: string;
  title: string;
  description: string[];
  tech: string[];
  github: string;
  live: string | null;
  video: string;
}

const PROJECTS: Project[] = [
  {
    id: 0,
    category: 'Artificial Intelligence',
    year: '2025',
    title: 'Sola – Native Tamil Voice AI Agent',
    description: [
      'Built a native Tamil voice AI assistant capable of understanding different regional accents and helping users search for nearby services and book appointments through natural conversations.',
      'Implemented context-aware conversations using Gemini Audio together with a vector database for personalised responses. Integrated Twilio for automated phone booking synced to Google Maps and Google Calendar.',
    ],
    tech: ['LLMs', 'LangChain', 'Gemini Audio', 'Twilio', 'Google Maps', 'Google Calendar', 'Vector Database'],
    github: 'https://github.com/Niranjan-23',
    live: null,
    video: solaVideo,
  },
  {
    id: 1,
    category: 'Computer Vision',
    year: '2025',
    title: 'Microplastic Detection in Water Samples',
    description: [
      'Developed an AI-assisted system to detect and count microplastics in water samples using image-based analysis.',
      'Prepared samples through chemical filtration, hydrogen peroxide treatment with Fe²⁺ catalyst, and Nile Red fluorescence staining. Processed microscope images using Roboflow AI for automated identification and counting.',
    ],
    tech: ['Computer Vision', 'Roboflow', 'Artificial Intelligence', 'Image Processing', 'Python'],
    github: 'https://github.com/Niranjan-23',
    live: null,
    video: microplasticsVideo,
  },
  {
    id: 2,
    category: 'Full Stack Development',
    year: '2025',
    title: 'TRVLCLK',
    description: [
      'Built and deployed a complete social media platform for travel photographers featuring user profiles, posts, comments, messaging, follow system, and real-time interactions.',
      'Developed a responsive React frontend together with a scalable Node.js and Express backend. Implemented JWT authentication, notifications, and WebSocket-based real-time updates.',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'WebSockets', 'MERN Stack'],
    github: 'https://github.com/Niranjan-23',
    live: 'https://trvlclk.onrender.com',
    video: trvlclkVideo,
  },
  {
    id: 3,
    category: 'Browser Extension',
    year: '2025',
    title: 'AdMe Chrome Extension',
    description: [
      'Created a Chrome extension that replaces intrusive advertisements with AI-generated contextual content without affecting page performance.',
      'Used CSS selectors together with MutationObserver to dynamically replace advertisements. Integrated Gemini API and Imgflip API to generate contextual meme replacements and designed a responsive popup carousel.',
    ],
    tech: ['JavaScript', 'Chrome Extension API', 'Gemini API', 'Imgflip API', 'MutationObserver'],
    github: 'https://github.com/Niranjan-23',
    live: null,
    video: admeVideo,
  },
];

const TOTAL_SLIDES = PROJECTS.length + 1; // intro + 4 projects = 5

/* ────────────────────────────────────────────────
   Browser-chrome Video
──────────────────────────────────────────────── */
const ProjectVideo: React.FC<{ src: string; title: string; isActive: boolean }> = ({
  src, title, isActive,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isActive) v.play().catch(() => {});
    else v.pause();
  }, [isActive]);

  return (
    <div className="relative w-full h-full bg-[#0a0a0c] rounded-[10px] overflow-hidden shadow-inner">
      {/* Browser chrome */}
      <div className="absolute top-0 inset-x-0 h-7 z-10 bg-[#1a1a1f] border-b border-white/[0.07]
                      flex items-center px-3 gap-1.5">
        <span className="w-[9px] h-[9px] rounded-full bg-[#ff5f57]" />
        <span className="w-[9px] h-[9px] rounded-full bg-[#febc2e]" />
        <span className="w-[9px] h-[9px] rounded-full bg-[#28c840]" />
        <div className="ml-3 h-3.5 flex-1 max-w-[160px] bg-white/[0.06] rounded-full" />
      </div>
      <video
        ref={videoRef}
        src={src}
        muted loop playsInline
        aria-label={`Preview for ${title}`}
        className={`w-full h-full object-contain pt-7 transition-opacity duration-700
                    ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoadedData={() => setLoaded(true)}
      />
      {!loaded && (
        <div className="absolute inset-0 pt-7 flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-white/10 border-t-brand-green rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
};

/* ────────────────────────────────────────────────
   Main Component
──────────────────────────────────────────────── */
export const Projects: React.FC = () => {
  const sectionRef  = useRef<HTMLElement>(null);
  const pinRef      = useRef<HTMLDivElement>(null);
  const trackRef    = useRef<HTMLDivElement>(null);

  // Reactive state for render (progress indicator, video isActive)
  const [activeIndex, setActiveIndex] = useState(0);

  // Mutable refs for wheel/touch handler
  const activeIdxRef = useRef(0);
  const isAnimRef    = useRef(false);
  const lastTimeRef  = useRef(0);

  /* ──────────────────────────────────────────
     GSAP: Pin section with exact scroll height
  ────────────────────────────────────────── */
  useGSAP(() => {
    const pin   = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    // All anim-el elements start invisible
    gsap.set(track.querySelectorAll('.anim-el'), {
      opacity: 0, y: 22, filter: 'blur(4px)',
    });

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      ScrollTrigger.create({
        id: 'projects-pin',
        trigger: pin,
        pin: true,
        pinSpacing: true,
        start: 'top top',
        end: () => `+=${(TOTAL_SLIDES - 1) * window.innerHeight}`,
        invalidateOnRefresh: true,
        onEnter: () => {
          if (!isAnimRef.current) {
            activeIdxRef.current = 0;
            setActiveIndex(0);
            gsap.set(track, { x: 0 });
          }
        },
        onEnterBack: () => {
          if (!isAnimRef.current) {
            const lastIdx = TOTAL_SLIDES - 1;
            activeIdxRef.current = lastIdx;
            setActiveIndex(lastIdx);
            gsap.set(track, { x: -lastIdx * window.innerWidth });
          }
        },
        onUpdate: (self) => {
          if (!isAnimRef.current) {
            const idx = Math.round(self.progress * (TOTAL_SLIDES - 1));
            if (idx !== activeIdxRef.current) {
              activeIdxRef.current = idx;
              setActiveIndex(idx);
              gsap.to(track, {
                x: -idx * window.innerWidth,
                duration: 0.5,
                ease: 'power3.out',
              });
            }
          }
        },
      });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  /* ──────────────────────────────────────────
     Wheel & Touch handler — discrete one-card-per-event
  ────────────────────────────────────────── */
  useEffect(() => {
    const pin   = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;
    if (window.innerWidth < 768) return;

    // Helper: smooth GSAP transform on track + silent scroll update
    const goToCard = (targetIdx: number) => {
      if (isAnimRef.current) return;
      isAnimRef.current = true;
      activeIdxRef.current = targetIdx;
      setActiveIndex(targetIdx);

      const st = ScrollTrigger.getById('projects-pin');
      if (st) {
        window.scrollTo(0, st.start + targetIdx * window.innerHeight);
      }

      gsap.to(track, {
        x: -targetIdx * window.innerWidth,
        duration: 0.75,
        ease: 'power3.out',
        onComplete: () => {
          setTimeout(() => {
            isAnimRef.current = false;
          }, 200);
        },
      });
    };

    const onWheel = (e: WheelEvent) => {
      const st = ScrollTrigger.getById('projects-pin');
      if (!st) return;

      const scrollY = window.scrollY;
      const isPinned = scrollY >= st.start - 10 && scrollY <= st.end + 10;
      if (!isPinned) return;

      const dir  = e.deltaY > 0 ? 1 : -1;
      const next = activeIdxRef.current + dir;

      if (next < 0 || next >= TOTAL_SLIDES) {
        return;
      }

      e.preventDefault();

      const now = Date.now();
      if (isAnimRef.current || now - lastTimeRef.current < 750) return;
      if (Math.abs(e.deltaY) < 5) return;

      lastTimeRef.current = now;
      goToCard(next);
    };

    let tx = 0, ty = 0;
    const onTouchStart = (e: TouchEvent) => {
      tx = e.touches[0].clientX;
      ty = e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const st = ScrollTrigger.getById('projects-pin');
      if (!st) return;
      const scrollY = window.scrollY;
      if (scrollY < st.start - 10 || scrollY > st.end + 10) return;

      const dx = e.changedTouches[0].clientX - tx;
      const dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dy) > Math.abs(dx)) return;
      const dir  = dx < -40 ? 1 : dx > 40 ? -1 : 0;
      if (!dir) return;
      const next = activeIdxRef.current + dir;
      if (next < 0 || next >= TOTAL_SLIDES) return;

      const now = Date.now();
      if (isAnimRef.current || now - lastTimeRef.current < 750) return;
      lastTimeRef.current = now;
      goToCard(next);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend',   onTouchEnd,   { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend',   onTouchEnd);
    };
  }, []);

  /* ──────────────────────────────────────────
     Animate content on each card change
  ────────────────────────────────────────── */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const slides = Array.from(track.querySelectorAll<HTMLElement>('.proj-slide'));
    const active  = slides[activeIndex];
    if (!active) return;

    slides.forEach((s, i) => {
      if (i === activeIndex) return;
      gsap.killTweensOf(s.querySelectorAll('.anim-el'));
      gsap.set(s.querySelectorAll('.anim-el'), { opacity: 0, y: 22, filter: 'blur(4px)' });
    });

    const els = active.querySelectorAll('.anim-el');
    gsap.fromTo(
      els,
      { opacity: 0, y: 22, filter: 'blur(4px)' },
      {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: 0.55, stagger: 0.065,
        ease: 'power3.out', clearProps: 'filter',
      }
    );
  }, [activeIndex]);

  /* ──────────────────────────────────────────
     Render
  ────────────────────────────────────────── */
  return (
    <section id="projects" ref={sectionRef} className="relative w-full">

      {/* ════════════════════════════════════════
          DESKTOP — Pinned snap gallery
      ════════════════════════════════════════ */}
      <div
        ref={pinRef}
        className="hidden md:block relative w-full h-screen overflow-hidden bg-bg-primary"
      >
        {/* Ambient background */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 grid-overlay opacity-[0.05]" />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75vw] h-[75vh]"
            style={{ background: 'radial-gradient(ellipse at center, rgba(47,107,69,0.10) 0%, transparent 70%)' }}
          />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-bg-primary to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg-primary to-transparent" />
        </div>

        {/* ── Horizontal Track ── */}
        <div
          ref={trackRef}
          className="relative z-10 flex flex-row h-full"
          style={{ width: `${TOTAL_SLIDES * 100}vw`, willChange: 'transform' }}
        >

          {/* ── Slide 0 · Introduction ── */}
          <div className="proj-slide flex-shrink-0 w-screen h-full flex items-center justify-center px-[7.5vw]">
            <div
              className="relative w-full max-w-[85vw] h-[75vh] flex flex-col items-center
                         justify-center text-center bg-[#111116] border border-white/[0.06]
                         rounded-[22px] px-20 py-14 overflow-hidden"
              style={{ boxShadow: '0 40px 90px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.04)' }}
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[60%] pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 50% -10%, rgba(47,107,69,0.13) 0%, transparent 65%)' }} />

              <span className="anim-el block text-[10px] font-bold tracking-[0.35em] text-brand-green uppercase mb-8 select-none">
                Projects
              </span>
              <h2
                className="anim-el font-display font-bold text-white tracking-tight leading-[0.93] mb-9 select-none"
                style={{ fontSize: 'clamp(3.2rem, 7vw, 6.5rem)' }}
              >
                Selected Work
              </h2>
              <p className="anim-el text-[15px] text-text-muted font-light leading-[1.9] max-w-[52ch] select-none">
                A curated collection of projects showcasing expertise in Artificial Intelligence,
                Full Stack Development, Computer Vision, and modern web technologies — each solving
                a real-world problem with a focus on performance, scalability, and user experience.
              </p>

              <div className="anim-el absolute bottom-10 flex items-center gap-2.5 select-none">
                <span className="text-[11px] tracking-[0.18em] text-text-muted/40 uppercase font-light">
                  Scroll to explore
                </span>
                <span className="text-brand-green text-sm">→</span>
              </div>
            </div>
          </div>

          {/* ── Project Slides ── */}
          {PROJECTS.map((project, pIdx) => {
            const isVideoLeft = pIdx % 2 === 0;
            const slideIndex  = pIdx + 1;
            const isActive    = activeIndex === slideIndex;

            return (
              <div
                key={project.id}
                className="proj-slide flex-shrink-0 w-screen h-full flex items-center justify-center px-[7.5vw]"
              >
                <div
                  className={`relative w-full max-w-[85vw] h-[75vh] flex overflow-hidden
                              bg-[#111116] border border-white/[0.06] rounded-[22px]
                              ${isVideoLeft ? 'flex-row' : 'flex-row-reverse'}`}
                  style={{ boxShadow: '0 40px 90px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.04)' }}
                >
                  <div className="absolute inset-0 rounded-[22px] pointer-events-none"
                    style={{
                      background: isVideoLeft
                        ? 'radial-gradient(ellipse at 15% 50%, rgba(47,107,69,0.08) 0%, transparent 55%)'
                        : 'radial-gradient(ellipse at 85% 50%, rgba(47,107,69,0.08) 0%, transparent 55%)',
                    }}
                  />

                  <div className="anim-el flex-shrink-0 p-3 flex items-center justify-center" style={{ width: '66%' }}>
                    <div className="w-full max-h-full aspect-[1906/1036]">
                      <ProjectVideo src={project.video} title={project.title} isActive={isActive} />
                    </div>
                  </div>

                  <div
                    className="absolute top-8 bottom-8 w-px bg-white/[0.05]"
                    style={isVideoLeft ? { left: '66%' } : { right: '66%' }}
                  />

                  <div className="flex flex-col justify-center px-8 lg:px-10 py-10 min-w-0" style={{ width: '34%' }}>
                    <div className="anim-el flex items-center gap-3 mb-5">
                      <span className="text-[10px] font-bold tracking-[0.26em] text-brand-green uppercase">
                        {project.category}
                      </span>
                      <span className="text-[10px] font-mono text-text-muted/35 select-none">
                        · {project.year}
                      </span>
                    </div>

                    <h3
                      className="anim-el font-display font-bold text-white tracking-tight leading-[1.08] mb-5"
                      style={{ fontSize: 'clamp(1.4rem, 2.4vw, 2.4rem)' }}
                    >
                      {project.title}
                    </h3>

                    {project.description.map((para, dIdx) => (
                      <p key={dIdx} className="anim-el text-[13px] text-text-muted font-light leading-[1.88] mb-3 last:mb-0">
                        {para}
                      </p>
                    ))}

                    <div className="anim-el w-10 h-px bg-white/[0.08] my-5 flex-shrink-0" />

                    <div className="flex flex-wrap gap-1.5 mb-7">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="anim-el text-[10px] font-medium uppercase tracking-wider
                                     px-2.5 py-[5px] rounded-full cursor-default select-none
                                     border border-white/[0.08] bg-white/[0.03] text-text-muted/75
                                     hover:border-brand-green/40 hover:bg-brand-green/[0.08]
                                     hover:text-white transition-all duration-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="anim-el group flex items-center gap-2 text-xs font-semibold text-white
                                     px-5 py-2.5 rounded-full bg-brand-green hover:bg-brand-green-hover
                                     shadow-md shadow-brand-green/20 hover:shadow-brand-green/35
                                     transition-all duration-300 cursor-pointer select-none"
                        >
                          View Live
                          <ExternalLink className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="anim-el group flex items-center gap-2 text-xs font-semibold
                                   text-text-muted hover:text-white px-5 py-2.5 rounded-full
                                   bg-white/[0.04] hover:bg-white/[0.09]
                                   border border-white/[0.09] hover:border-white/[0.22]
                                   transition-all duration-300 cursor-pointer select-none"
                      >
                        <GithubIcon className="w-4 h-4" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Progress Indicator ── */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20
                        flex items-center gap-3 pointer-events-none select-none">
          <span className="font-mono text-sm font-bold text-white tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-[5px]">
            {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
              <span
                key={i}
                className="block rounded-full transition-all duration-500 ease-out"
                style={{
                  height: '3px',
                  width: i === activeIndex ? '20px' : '5px',
                  background: i === activeIndex ? 'var(--brand-green)' : 'rgba(255,255,255,0.18)',
                }}
              />
            ))}
          </div>
          <span className="font-mono text-sm text-text-muted/35 tabular-nums">
            {String(TOTAL_SLIDES).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* ════════════════════════════════════════
          MOBILE — Vertical stack (Optimized Spacing)
      ════════════════════════════════════════ */}
      <div className="md:hidden bg-bg-primary">

        {/* Intro - Compact mobile spacing */}
        <div className="flex flex-col items-center justify-center text-center
                        px-6 py-14 border-b border-white/[0.05]">
          <span className="text-[10px] font-bold tracking-[0.35em] text-brand-green uppercase mb-3">
            Projects
          </span>
          <h2 className="font-display font-bold text-white text-[2.2rem] tracking-tight leading-[0.95] mb-4">
            Selected Work
          </h2>
          <p className="text-xs text-text-muted font-light leading-[1.8] max-w-xs">
            A curated collection of projects in AI, Full Stack Development, Computer Vision,
            and modern web technologies.
          </p>
          <div className="mt-6 flex items-center gap-2 text-[10px] tracking-[0.18em] text-text-muted/40 uppercase">
            Scroll to explore <span className="text-brand-green">↓</span>
          </div>
        </div>

        {/* Project cards */}
        {PROJECTS.map((project, pIdx) => {
          const isVideoLeft = pIdx % 2 === 0;
          return (
            <div key={project.id} className="px-4 py-8 border-b border-white/[0.05]">
              <div
                className="bg-[#111116] border border-white/[0.07] rounded-[18px] overflow-hidden"
                style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
              >
                {/* Video */}
                <div className={`w-full ${isVideoLeft ? '' : 'order-2'}`}
                  style={{ aspectRatio: '1906/1036' }}>
                  <div className="relative w-full h-full bg-[#0a0a0c]">
                    <div className="absolute top-0 inset-x-0 h-6 bg-[#1a1a1f] border-b border-white/[0.06]
                                    flex items-center px-2.5 gap-1 z-10">
                      <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                      <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
                      <span className="w-2 h-2 rounded-full bg-[#28c840]" />
                    </div>
                    <video src={project.video} muted loop playsInline autoPlay
                      className="w-full h-full object-contain pt-6" />
                  </div>
                </div>

                {/* Content */}
                <div className={`p-5 flex flex-col gap-3.5 ${isVideoLeft ? '' : 'order-1'}`}>
                  <div className="flex items-center gap-2.5">
                    <span className="text-[9px] font-bold tracking-[0.26em] text-brand-green uppercase">
                      {project.category}
                    </span>
                    <span className="text-[9px] font-mono text-text-muted/35">· {project.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-white text-lg tracking-tight leading-snug">
                    {project.title}
                  </h3>
                  {project.description.map((para, i) => (
                    <p key={i} className="text-xs text-text-muted font-light leading-[1.8]">{para}</p>
                  ))}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tech.map((t) => (
                      <span key={t}
                        className="text-[9px] font-medium uppercase tracking-wider px-2.5 py-[4px]
                                   rounded-full border border-white/[0.08] bg-white/[0.03] text-text-muted/70">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-white px-4 py-2
                                   rounded-full bg-brand-green cursor-pointer">
                        View Live <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-text-muted
                                 hover:text-white px-4 py-2 rounded-full bg-white/[0.04]
                                 border border-white/[0.08] hover:border-white/20
                                 transition-all duration-300 cursor-pointer">
                      <GithubIcon className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
};

export default Projects;
