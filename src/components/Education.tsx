import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, BookOpen } from 'lucide-react';

export const Education: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0, filter: 'blur(4px)' },
    visible: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <section id="education" className="relative w-full bg-bg-primary py-36 px-6 md:px-12 lg:px-20 overflow-hidden border-t border-white/5 text-left">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] radial-glow-green opacity-25 pointer-events-none" />

      <div className="w-full max-w-5xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <p className="text-xs font-semibold tracking-widest text-brand-green uppercase mb-3">01 / Academy</p>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-text-black tracking-tight leading-tight">
            Academic Foundation
          </h2>
        </motion.div>

        {/* 2-Card Grid (Degree & 12th) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
        >
          
          {/* Card 1: Degree Details */}
          <motion.div
            variants={itemVariants}
            className="group relative bg-bg-secondary/40 border border-white/5 rounded-[32px] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] backdrop-blur-md hover:border-brand-green/20 transition-all duration-500 overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute -right-24 -top-24 w-60 h-60 rounded-full bg-brand-green/5 blur-[80px] pointer-events-none group-hover:scale-125 transition-transform duration-700" />
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-brand-green/10 rounded-2xl text-brand-green border border-brand-green/10">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display text-text-black">Karpagam College of Engineering</h3>
                  <p className="text-xs text-text-muted mt-0.5 font-light">Autonomous Institution | Erode, India</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-base font-semibold text-brand-green tracking-wide">
                  B.E. Electrical & Electronics Engineering
                </h4>
                <p className="text-xs md:text-sm text-text-muted leading-relaxed font-light font-sans text-justify">
                  Integrating hardware physics and software logic. My academic major focuses on control systems, embedded systems, and software engineering, preparing me to architect robust digital products.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 mt-8 border-t border-white/5">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-brand-green" />
                <div>
                  <p className="text-[9px] text-text-muted uppercase tracking-wider font-semibold">CGPA</p>
                  <p className="text-sm font-bold text-text-black">8.39 / 10</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-green" />
                <div>
                  <p className="text-[9px] text-text-muted uppercase tracking-wider font-semibold">Duration</p>
                  <p className="text-sm font-bold text-text-black">2023 – 2027</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: 12th Grade Details */}
          <motion.div
            variants={itemVariants}
            className="group relative bg-bg-secondary/40 border border-white/5 rounded-[32px] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] backdrop-blur-md hover:border-brand-green/20 transition-all duration-500 overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute -right-24 -top-24 w-60 h-60 rounded-full bg-brand-green/5 blur-[80px] pointer-events-none group-hover:scale-125 transition-transform duration-700" />
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-brand-green/10 rounded-2xl text-brand-green border border-brand-green/10">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display text-text-black">Maharishi International Residential School</h3>
                  <p className="text-xs text-text-muted mt-0.5 font-light">CBSE | Kanchipuram, India</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-base font-semibold text-brand-green tracking-wide">
                  HSE (Class 12)
                </h4>
                <p className="text-xs md:text-sm text-text-muted leading-relaxed font-light font-sans text-justify">
                  Focused coursework in Mathematics, Physics, Chemistry, and Computer Science. Built strong foundational mathematical skills and analytical thinking patterns that underpin digital computing systems.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 mt-8 border-t border-white/5">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-brand-green" />
                <div>
                  <p className="text-[9px] text-text-muted uppercase tracking-wider font-semibold">Percentage</p>
                  <p className="text-sm font-bold text-text-black">86.2%</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-green" />
                <div>
                  <p className="text-[9px] text-text-muted uppercase tracking-wider font-semibold">Duration</p>
                  <p className="text-sm font-bold text-text-black">2022 – 2023</p>
                </div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Education;
