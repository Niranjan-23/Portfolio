import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Zap } from 'lucide-react';

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const timelineData: TimelineItem[] = [
  {
    year: '2024',
    title: 'Began Software & AI Development',
    description: 'Started engineering journey, focusing on core programming in C++ and Python. Explored AI foundational concepts, machine learning algorithms, and basic computer vision models.',
    icon: <Zap className="w-5 h-5 text-[#10B981]" />,
  },
  {
    year: '2025',
    title: 'Full-Stack & Intelligent Projects',
    description: 'Developed full-stack web applications using the MERN Stack, implemented real-time communication via WebSockets, and designed AI models using Roboflow computer vision workflows.',
    icon: <Briefcase className="w-5 h-5 text-[#10B981]" />,
  },
  {
    year: '2026',
    title: 'Advanced AI Agents & Voice Systems',
    description: 'Built complex LLM pipelines, autonomous voice AI assistants, and context-aware agents integrating LangChain, Gemini API, vector search databases, and telephony networks.',
    icon: <Award className="w-5 h-5 text-[#10B981]" />,
  },
];

export const Timeline: React.FC = () => {
  return (
    <section id="experience" className="relative w-full bg-white py-32 px-6 md:px-12 lg:px-20 overflow-hidden border-t border-black/5">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#10B981]/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-yellow-100/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-left mb-20">
          <p className="text-sm font-semibold tracking-widest text-[#10B981] uppercase mb-2">04 / Journey</p>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-[#111111] tracking-tight">Experience Timeline</h2>
        </div>

        {/* Timeline Container */}
        <div className="relative w-full mt-10">
          
          {/* Vertical Center Line (Desktop) */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#10B981]/30 via-[#10B981]/10 to-transparent -translate-x-1/2" />
          
          {/* Timeline Items */}
          <div className="space-y-16 md:space-y-24">
            {timelineData.map((item, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={item.year}
                  className="relative flex flex-col md:flex-row items-start md:items-center w-full"
                >
                  
                  {/* Glowing Node Marker */}
                  <div className="absolute left-[20px] md:left-1/2 top-[24px] md:top-1/2 -translate-y-1/2 -translate-x-1/2 z-20">
                    <motion.div 
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="w-10 h-10 rounded-full bg-white border-2 border-[#10B981] flex items-center justify-center shadow-md shadow-[#10B981]/10"
                    >
                      {item.icon}
                    </motion.div>
                  </div>

                  {/* Left Side (Desktop Only) - Card or Year */}
                  <div className="w-full md:w-1/2 pr-0 md:pr-16 text-left md:text-right hidden md:block">
                    {isEven ? (
                      <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-2"
                      >
                        <span className="text-5xl lg:text-6xl font-black font-display text-[#10B981]/20 tracking-tight">
                          {item.year}
                        </span>
                      </motion.div>
                    ) : (
                      // Description Card on Left
                      <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="bg-white p-6 md:p-8 rounded-[24px] border border-black/5 text-left shadow-md hover:border-[#10B981]/30 transition-colors duration-300"
                      >
                        <span className="text-xs font-semibold tracking-wider text-[#10B981] uppercase block mb-1">
                          {item.year}
                        </span>
                        <h3 className="text-xl font-bold font-display text-[#111111] mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#71717A] leading-relaxed font-light font-sans">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </div>

                  {/* Right Side - Card or Year */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-16 text-left">
                    {/* Year on Mobile (displayed top-left) */}
                    <div className="md:hidden mb-2">
                      <span className="text-3xl font-black font-display text-[#10B981]/40 tracking-tight">
                        {item.year}
                      </span>
                    </div>

                    {!isEven ? (
                      // Year on Desktop Right
                      <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-2 hidden md:block"
                      >
                        <span className="text-5xl lg:text-6xl font-black font-display text-[#10B981]/20 tracking-tight">
                          {item.year}
                        </span>
                      </motion.div>
                    ) : (
                      // Description Card on Right (for Even rows)
                      <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="bg-white p-6 md:p-8 rounded-[24px] border border-black/5 shadow-md hover:border-[#10B981]/30 transition-colors duration-300"
                      >
                        <span className="text-xs font-semibold tracking-wider text-[#10B981] uppercase block mb-1">
                          {item.year}
                        </span>
                        <h3 className="text-xl font-bold font-display text-[#111111] mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#71717A] leading-relaxed font-light font-sans">
                          {item.description}
                        </p>
                      </motion.div>
                    )}

                    {/* Mobile Only Content Card (always shown on right side on mobile) */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.8 }}
                      className="bg-white p-6 rounded-[20px] border border-black/5 shadow-sm md:hidden mt-2"
                    >
                      <h3 className="text-lg font-bold font-display text-[#111111] mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#71717A] leading-relaxed font-sans font-light">
                        {item.description}
                      </p>
                    </motion.div>

                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Timeline;
