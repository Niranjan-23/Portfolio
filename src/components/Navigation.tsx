import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export const Navigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 40;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: id === 'home' ? 0 : offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
      setIsMobileOpen(false);
    }
  };

  // Prevent background body scroll when full screen mobile menu is active
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  return (
    <>
      {/* ══════════════════════════════════════════
          DESKTOP: FLOATING PILL NAVBAR (>= 768px)
      ══════════════════════════════════════════ */}
      <div className="hidden md:flex fixed top-6 left-1/2 -translate-x-1/2 z-50 w-auto select-none pointer-events-auto">
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center bg-[#111111]/95 border border-white/10 rounded-full py-2 px-2.5 shadow-[0_25px_60px_rgba(0,0,0,0.45)] backdrop-blur-md"
        >
          <ul className="flex items-center gap-2 m-0 p-0">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="relative list-none">
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-xs md:text-[13px] font-bold tracking-wider uppercase transition-colors duration-300 cursor-pointer ${
                      isActive ? 'text-black z-10' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 bg-white border border-black/10 rounded-full z-[-1]"
                      />
                    )}
                    {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </motion.nav>
      </div>

      {/* ══════════════════════════════════════════
          MOBILE: 3-LINE BUTTON & FULL SCREEN MENU (< 768px)
      ══════════════════════════════════════════ */}
      <div className="md:hidden fixed top-5 right-5 z-[60] select-none pointer-events-auto">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="w-12 h-12 rounded-full bg-[#111114]/95 border border-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-[0_15px_35px_rgba(0,0,0,0.7)] cursor-pointer active:scale-95 transition-all"
          aria-label="Toggle Navigation Menu"
        >
          {isMobileOpen ? (
            <X className="w-5 h-5 text-brand-green" />
          ) : (
            <Menu className="w-5 h-5 text-white" />
          )}
        </button>
      </div>

      {/* FULL SCREEN Mobile Menu Modal Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden fixed inset-0 z-50 bg-[#0a0a0d]/98 border-0 backdrop-blur-3xl flex flex-col justify-between p-8 overflow-y-auto select-none pointer-events-auto"
          >
            {/* Header branding */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-mono font-bold tracking-[0.3em] text-brand-green uppercase">
                NIRANJAN B
              </span>
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                Menu
              </span>
            </div>

            {/* Navigation List - Large Bold Typography */}
            <div className="flex flex-col gap-6 my-auto py-8">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => scrollToSection(item.id)}
                    className="group w-full text-left flex items-center justify-between py-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono text-white/30 font-medium">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-3xl font-bold font-display tracking-tight uppercase transition-colors duration-300 ${
                          isActive
                            ? 'text-brand-green'
                            : 'text-white group-hover:text-brand-green'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>

                    <ArrowUpRight className={`w-6 h-6 transition-all duration-300 ${
                      isActive ? 'text-brand-green opacity-100 translate-x-1 -translate-y-1' : 'text-white/30 opacity-0 group-hover:opacity-100 group-hover:text-brand-green'
                    }`} />
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile Footer info */}
            <div className="flex items-center justify-between pt-6 border-t border-white/10 text-xs text-white/50 font-mono">
              <span>niranjan230525@gmail.com</span>
              <span className="text-brand-green font-semibold">2026 Portfolio</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
