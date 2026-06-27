import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, Check, Copy } from 'lucide-react';
import Magnetic from './Magnetic';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'niranjan230525@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative w-full min-h-screen bg-bg-primary py-32 px-6 md:px-12 lg:px-20 overflow-hidden flex flex-col justify-center items-center border-t border-black/5 dark:border-white/5 transition-colors duration-500">
      {/* Background soft glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] radial-glow-accent opacity-20 pointer-events-none" />
      <div className="absolute top-10 right-10 w-80 h-80 bg-brand-green/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-4xl z-10 text-center">
        
        {/* Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-sm font-semibold tracking-widest text-brand-green uppercase mb-2">04 / Connect</p>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-text-black tracking-tight">Get In Touch</h2>
        </motion.div>

        {/* Contact Glassmorphism Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="bg-bg-primary max-w-2xl mx-auto rounded-[32px] p-8 md:p-12 border border-black/5 dark:border-white/5 relative overflow-hidden group shadow-md hover:shadow-xl hover:border-brand-green/25 transition-all duration-500 text-left flex flex-col items-center"
        >
          {/* Card Inner Glow */}
          <div className="absolute -left-20 -bottom-20 w-48 h-48 rounded-full bg-brand-green/5 blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />
          
          <h3 className="text-2xl font-bold font-display text-text-black mb-4 text-center">
            Let's create something together.
          </h3>
          <p className="text-sm text-text-muted leading-relaxed font-light font-sans mb-8 text-center max-w-md">
            Whether you want to discuss a software engineering opportunity, AI models, voice assistants, or just have a chat, feel free to reach out!
          </p>

          {/* Email Copy Box */}
          <div className="w-full max-w-md bg-bg-secondary border border-black/5 dark:border-white/5 rounded-2xl p-4 flex items-center justify-between mb-10 backdrop-blur-md shadow-sm">
            <div className="flex items-center gap-3 overflow-hidden mr-3">
              <Mail className="w-5 h-5 text-brand-green flex-shrink-0" />
              <span className="text-sm font-medium text-text-black truncate font-sans">{emailAddress}</span>
            </div>
            <button 
              onClick={handleCopyEmail}
              className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 border border-black/10 dark:border-white/10 hover:border-brand-green/45 hover:bg-brand-green/5 text-text-black hover:text-brand-green rounded-xl transition-all duration-300 cursor-pointer flex-shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500 font-sans">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="font-sans">Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Social Channels grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full max-w-lg mt-2 justify-center">
            
            {/* Email mailto */}
            <Magnetic>
              <a 
                href={`mailto:${emailAddress}`}
                className="flex flex-col items-center justify-center p-4 border border-black/5 dark:border-white/5 hover:border-brand-green/30 bg-bg-secondary hover:bg-brand-green/5 rounded-2xl transition-all duration-300 w-24 h-24 shadow-sm group/icon cursor-pointer"
              >
                <Mail className="w-6 h-6 text-text-muted group-hover/icon:text-brand-green transition-colors duration-300" />
                <span className="text-[10px] font-semibold text-text-muted mt-2 tracking-wide font-sans">Mail</span>
              </a>
            </Magnetic>

            {/* LinkedIn */}
            <Magnetic>
              <a 
                href="https://linkedin.com/in/niranjan-b"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-4 border border-black/5 dark:border-white/5 hover:border-brand-green/30 bg-bg-secondary hover:bg-brand-green/5 rounded-2xl transition-all duration-300 w-24 h-24 shadow-sm group/icon cursor-pointer"
              >
                <LinkedinIcon className="w-6 h-6 text-text-muted group-hover/icon:text-brand-green transition-colors duration-300" />
                <span className="text-[10px] font-semibold text-text-muted mt-2 tracking-wide font-sans">LinkedIn</span>
              </a>
            </Magnetic>

            {/* GitHub */}
            <Magnetic>
              <a 
                href="https://github.com/Niranjan-23"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-4 border border-black/5 dark:border-white/5 hover:border-brand-green/30 bg-bg-secondary hover:bg-brand-green/5 rounded-2xl transition-all duration-300 w-24 h-24 shadow-sm group/icon cursor-pointer"
              >
                <GithubIcon className="w-6 h-6 text-text-muted group-hover/icon:text-brand-green transition-colors duration-300" />
                <span className="text-[10px] font-semibold text-text-muted mt-2 tracking-wide font-sans">GitHub</span>
              </a>
            </Magnetic>

            {/* Resume */}
            <Magnetic>
              <a 
                href="/assets/resume.pdf"
                download="Niranjan_B_Resume.pdf"
                className="flex flex-col items-center justify-center p-4 border border-black/5 dark:border-white/5 hover:border-brand-green/30 bg-bg-secondary hover:bg-brand-green/5 rounded-2xl transition-all duration-300 w-24 h-24 shadow-sm group/icon cursor-pointer"
              >
                <FileText className="w-6 h-6 text-text-muted group-hover/icon:text-brand-green transition-colors duration-300" />
                <span className="text-[10px] font-semibold text-text-muted mt-2 tracking-wide font-sans">Resume</span>
              </a>
            </Magnetic>
            
          </div>
        </motion.div>

        {/* Footer copyright section */}
        <div className="mt-20 border-t border-black/5 dark:border-white/5 pt-8 text-xs text-text-muted font-light tracking-wide font-sans">
          <p>© {new Date().getFullYear()} Niranjan B.</p>
        </div>

      </div>
    </section>
  );
};

export default Contact;
