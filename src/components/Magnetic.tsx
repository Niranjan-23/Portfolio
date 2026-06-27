import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface MagneticProps {
  children: React.ReactElement;
  range?: number; // Distance in pixels that initiates pull
  actionForce?: number; // How strong the pull is (0.1 - 1.0)
}

export const Magnetic: React.FC<MagneticProps> = ({ 
  children, 
  range = 45, 
  actionForce = 0.35 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const elementCenterX = rect.left + rect.width / 2;
      const elementCenterY = rect.top + rect.height / 2;

      // Distance between mouse cursor and element center
      const distanceX = e.clientX - elementCenterX;
      const distanceY = e.clientY - elementCenterY;
      const distance = Math.hypot(distanceX, distanceY);

      if (distance < range) {
        // Apply magnetic pull
        gsap.to(element, {
          x: distanceX * actionForce,
          y: distanceY * actionForce,
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        // Return to normal
        gsap.to(element, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.4)',
        });
      }
    };

    const handleMouseLeave = () => {
      // Revert completely
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.4)',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [range, actionForce]);

  return (
    <div ref={containerRef} className="inline-block">
      {children}
    </div>
  );
};

export default Magnetic;
