import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const Hero: React.FC = () => {
  // Motion values for subtle parallax mouse hover interactions
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs configuration
  const springConfig = { stiffness: 80, damping: 30, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Restricted transform ranges for premium details
  const glowX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const glowY = useTransform(springY, [-0.5, 0.5], [-8, 8]);
  const glowScale = useTransform(springY, [-0.5, 0.5], [0.99, 1.01]);

  const portraitX = useTransform(springX, [-0.5, 0.5], [5, -5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const normX = (clientX / width) - 0.5;
    const normY = (clientY / height) - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-screen bg-transparent flex flex-col justify-between py-12 md:py-16 px-6 md:px-12 lg:px-20 overflow-hidden select-none"
    >
      {/* 1. Subtle Background Grid Overlay */}
      <div className="absolute inset-0 grid-overlay opacity-[0.08] pointer-events-none z-0" />

      {/* 2. Soft Radial Glow behind typography */}
      <motion.div
        style={{ x: glowX, y: glowY, scale: glowScale }}
        className="absolute top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0 w-[950px] h-[950px] flex items-center justify-center"
      >
        <div className="absolute w-[850px] h-[850px] bg-[#2F6B45]/8 blur-[140px] rounded-full" />
        <div className="absolute w-[550px] h-[550px] bg-[#2F6B45]/12 blur-[100px] rounded-full" />
        <div className="absolute w-[220px] h-[220px] bg-[#2F6B45]/15 blur-[50px] rounded-full" />
      </motion.div>

      {/* 3. Main Hero Stage */}
      <div className="relative w-full flex-grow flex items-center justify-center z-10 mt-6 md:mt-0">
        
        {/* Desktop Layout Viewport (>= 768px) - Original Exact Desktop Positioning & Size */}
        <div className="hidden md:block relative w-full h-[80vh] pointer-events-none">
          
          {/* Centered Large Background Typography */}
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="absolute left-1/2 top-[23%] -translate-x-1/2 -translate-y-1/2 z-0 w-full text-center"
          >
            <h1
              style={{ letterSpacing: "-0.065em", fontWeight: 800 }}
              className="text-[clamp(6rem,15vw,17.5rem)] font-sans font-black leading-none bg-gradient-to-b from-white/85 to-transparent bg-clip-text text-transparent uppercase select-none tracking-tighter opacity-[0.24]"
            >
              NIRANJAN
            </h1>
          </motion.div>

          {/* Centered Portrait overlapping background text */}
          <motion.div
            style={{ x: portraitX }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="absolute left-1/2 bottom-0 -translate-x-1/2 z-10 flex items-end justify-center select-none"
          >
            <img
              src="/assets/niranjan.png"
              alt="Niranjan B"
              className="h-[75vh] max-h-[880px] max-w-[42vw] w-auto object-contain select-none pointer-events-none"
              style={{
                maskImage: 'linear-gradient(to bottom, black 0%, black 80%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 80%, transparent 100%)'
              }}
            />
          </motion.div>

          {/* Left Text Block */}
          <motion.div
            initial={{ opacity: 0, x: -40, y: "-50%" }}
            animate={{ opacity: 1, x: 0, y: "-50%" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            style={{ left: "13%", top: "68%" }}
            className="absolute w-[22%] max-w-[270px] pointer-events-auto text-left z-20"
          >
            <p className="text-base lg:text-[19.5px] font-normal text-text-black leading-[1.85] font-sans select-none">
              Hello, I'm <strong className="font-bold text-brand-green">Niranjan</strong>, a Full Stack Developer and Engineering student from India. I build modern websites, web applications, and digital experiences with a strong focus on performance, clean design, and user experience.
            </p>
          </motion.div>

          {/* Right Text Block */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: "-50%" }}
            animate={{ opacity: 1, x: 0, y: "-50%" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            style={{ right: "13%", top: "68%" }}
            className="absolute w-[22%] max-w-[270px] pointer-events-auto text-right z-20"
          >
            <p className="text-base lg:text-[19.5px] font-normal text-text-black leading-[1.85] font-sans select-none">
              I transform ideas into elegant digital products through modern development, creative problem solving, and intuitive user experiences.
            </p>
          </motion.div>

        </div>

        {/* Mobile / Tablet Responsive Layout Viewport (< 768px) */}
        <div className="relative flex md:hidden flex-col items-center justify-center w-full z-10 pt-6 pb-10 px-4">
          
          {/* Background Typography Watermark for Mobile */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-[4%] -translate-x-1/2 -translate-y-1/2 z-0 w-full text-center pointer-events-none select-none"
          >
            <h1
              style={{ letterSpacing: "-0.05em", fontWeight: 800 }}
              className="text-[18vw] sm:text-[16vw] font-sans font-black leading-none bg-gradient-to-b from-white/85 to-transparent bg-clip-text text-transparent uppercase tracking-tighter opacity-[0.24]"
            >
              NIRANJAN
            </h1>
          </motion.div>

          {/* Portrait Image Layered on top of background text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative z-10 h-[42vh] max-h-[380px] w-auto flex items-end justify-center mb-6 overflow-hidden pointer-events-none select-none"
          >
            <img
              src="/assets/niranjan.png"
              alt="Niranjan B"
              className="h-full w-auto object-contain select-none pointer-events-none"
              style={{
                maskImage: 'linear-gradient(to bottom, black 0%, black 80%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 80%, transparent 100%)'
              }}
            />
          </motion.div>

          {/* Intro Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative z-20 text-center w-full max-w-md space-y-4"
          >
            <p className="text-sm font-normal text-text-black leading-[1.8] font-sans px-2">
              Hello, I'm <strong className="font-bold text-brand-green">Niranjan</strong>, a Full Stack Developer and Engineering student from India. I build modern websites, web applications, and digital experiences with a strong focus on performance, clean design, and user experience.
            </p>

            <p className="text-xs font-normal text-text-muted leading-[1.8] font-sans px-2 border-t border-white/5 pt-3">
              I transform ideas into elegant digital products through modern development, creative problem solving, and intuitive user experiences.
            </p>
          </motion.div>
        </div>

      </div>

      {/* 4. Footer Section */}
      <div className="w-full flex justify-between items-center z-20 pt-6 px-2 md:px-0">
        <div className="text-xs text-text-black font-medium opacity-70">
          © Niranjan 2026
        </div>
        <div className="text-xs text-text-black font-medium opacity-70 hover:translate-y-0.5 transition-transform duration-300 cursor-pointer">
          (Scroll down)
        </div>
      </div>

    </section>
  );
};

export default Hero;
