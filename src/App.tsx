import { useEffect } from 'react';
import Navigation from './components/Navigation';
import SocialBar from './components/SocialBar';
import Hero from './components/Hero';
import Education from './components/Education';
import Technologies from './components/Technologies';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';

function App() {
  // Global mouse coordinates listener to drive hover glow effect on cards (using custom CSS variables)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cards = document.querySelectorAll('.glass-card-glow');
      cards.forEach((card) => {
        const rect = (card as HTMLElement).getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        (card as HTMLElement).style.setProperty('--mouse-x', `${x}px`);
        (card as HTMLElement).style.setProperty('--mouse-y', `${y}px`);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="w-full bg-bg-primary min-h-screen text-text-black overflow-x-hidden selection:bg-brand-green/20 selection:text-text-black">
      {/* Background noise texture overlay */}
      <div className="bg-grain" />

      {/* Floating Pill Centered Navigation */}
      <Navigation />

      {/* Floating vertical social action bar on the right */}
      <SocialBar />

      {/* Hero Header Viewport */}
      <Hero />

      {/* Academic Foundation Section */}
      <Education />

      {/* Minimalist Skills Grid */}
      <Technologies />

      {/* Selected Projects Showcase */}
      <Projects />

      {/* Certifications & Learning */}
      <Certificates />

      {/* Minimalist Contact Card */}
      <Contact />
    </div>
  );
}

export default App;
