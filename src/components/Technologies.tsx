import React from 'react';

// High-fidelity custom SVG icons for each technology to maintain premium visuals
const Icons: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
  react: (props) => (
    <svg viewBox="0 0 128 128" {...props}>
      <circle cx="64" cy="64" r="10.5" fill="#00D8FF"/>
      <path stroke="#00D8FF" strokeWidth="4.5" fill="none" d="M64 31c26 0 47 14.8 47 33s-21 33-47 33-47-14.8-47-33 21-33 47-33z" transform="rotate(30 64 64)"/>
      <path stroke="#00D8FF" strokeWidth="4.5" fill="none" d="M64 31c26 0 47 14.8 47 33s-21 33-47 33-47-14.8-47-33 21-33 47-33z" transform="rotate(90 64 64)"/>
      <path stroke="#00D8FF" strokeWidth="4.5" fill="none" d="M64 31c26 0 47 14.8 47 33s-21 33-47 33-47-14.8-47-33 21-33 47-33z" transform="rotate(150 64 64)"/>
    </svg>
  ),
  javascript: (props) => (
    <svg viewBox="0 0 128 128" {...props}>
      <rect width="128" height="128" fill="#F7DF1E" rx="16"/>
      <path d="M107.5 90c-1.8-3-5.2-5-9.1-5-3.8 0-6.2 2.1-6.2 5 0 2.5 1.7 4.3 5.7 5.9 6.8 2.6 11.9 5.3 11.9 12.3 0 7.8-6.2 13-15.5 13-8.8 0-14.4-4.1-16.7-9.5l8.6-5c1.6 3.1 4.7 4.9 8.1 4.9 3.9 0 6.4-1.8 6.4-4.8 0-3-2-4.5-6.6-6.4-6.3-2.5-11-5.5-11-12 0-7.1 5.5-12 14.2-12 7.5 0 12.8 3.5 15.2 8.4L107.5 90zM71 63.3h11v34.8c0 9.7-5.8 14.7-16.1 14.7-9.4 0-14.9-5.1-18.1-10.6l8.8-5.2c1.8 3.2 4 5.7 7.9 5.7 3.8 0 6.4-1.9 6.4-5.6V63.3z" fill="#000"/>
    </svg>
  ),
  node: (props) => (
    <svg viewBox="0 0 128 128" {...props}>
      <path fill="#339933" d="M117.4 34.6l-50-28.9c-2.1-1.2-4.7-1.2-6.8 0l-50 28.9c-2.1 1.2-3.4 3.5-3.4 5.9v57.7c0 2.4 1.3 4.7 3.4 5.9l50 28.9c1 0.6 2.2 0.9 3.4 0.9s2.4-0.3 3.4-0.9l50-28.9c2.1-1.2 3.4-3.5 3.4-5.9v-57.7c0-2.4-1.3-4.7-3.4-5.9zm-53.4 82.2l-40.4-23.3v-46.7l40.4 23.3v46.7zm6.8-52.6l-40.4-23.3 40.4-23.3 40.4 23.3-40.4 23.3zm40.4 29.3l-40.4 23.3v-46.7l40.4-23.3v46.7z"/>
    </svg>
  ),
  express: (props) => (
    <svg viewBox="0 0 128 128" {...props}>
      <rect width="128" height="128" fill="#111111" rx="16"/>
      <text x="64" y="76" fontSize="40" fontWeight="bold" fill="#FFFFFF" textAnchor="middle" fontFamily="sans-serif">ex</text>
    </svg>
  ),
  mongodb: (props) => (
    <svg viewBox="0 0 128 128" {...props}>
      <path fill="#4DB33D" d="M85.7 57.5c-2-8.3-6.8-15.6-13.6-20.9-4.8-3.7-7.8-8.1-7.8-8.1s-3 4.4-7.8 8.1c-6.8 5.3-11.6 12.6-13.6 20.9-2.2 9 0 18.2 4.8 25.5 5.5 8.2 12.7 13.9 16.6 15.6V30c0-1.8.8-3.5 2.2-4.6 1.4 1.1 2.2 2.8 2.2 4.6v68.5c3.9-1.7 11.1-7.4 16.6-15.6 4.8-7.3 7-16.5 4.8-25.5z"/>
      <path fill="#13AA52" d="M64.3 100.8V30c0-1.8.8-3.5 2.2-4.6v73.7c3.9-1.7 11.1-7.4 16.6-15.6 4.8-7.3 7-16.5 4.8-25.5-2-8.3-6.8-15.6-13.6-20.9-4.8-3.7-7.8-8.1-7.8-8.1s-1 1.5-2.2 3.1"/>
    </svg>
  ),
  cpp: (props) => (
    <svg viewBox="0 0 128 128" {...props}>
      <path fill="#00599C" d="M117.5 64c0-29.5-24-53.5-53.5-53.5S10.5 34.5 10.5 64s24 53.5 53.5 53.5 53.5-24 53.5-53.5z"/>
      <path fill="#FFF" d="M86.1 48.6c-4.4-6.8-12-11.3-20.7-11.3-15.1 0-27.4 12.3-27.4 27.4s12.3 27.4 27.4 27.4c8.7 0 16.3-4.5 20.7-11.3h17.9c-5.7 15.6-20.7 26.8-38.6 26.8-22.6 0-40.9-18.3-40.9-40.9S42.9 23.1 65.5 23.1c17.9 0 32.9 11.2 38.6 26.8H86.1z"/>
      <path fill="#00599C" d="M103.5 60.5h-9v-9h-6v9h-9v6h9v9h6v-9h9z"/>
    </svg>
  ),
  java: (props) => (
    <svg viewBox="0 0 128 128" {...props}>
      <path fill="#EA2D30" d="M84.4 75.3c1.8-1 4.5.3 4.5.3s-5.6 1.7-8.3 1c-2.4-.6-2.5-2.2 3.8-1.3zM81.2 68.2c4.1-.7 8.2.9 8.2.9s-7 1.3-10.7.3c-3.2-.9-3.2-2.7 2.5-1.2zM73.4 83.1c1.2-.7 3.5.3 3.5.3s-4.3 1.2-6.5.7c-2-.4-2-1.7 3-1z"/>
      <path fill="#5382A1" d="M51.8 116.1c1.9.3 5.4-.1 8.2-.8 7.3-1.8 13.9-6.4 20-10.5 1.7-1.1 4.2-2.9 4.2-2.9s-3.5 1.1-6.1 1.7c-8 1.9-16.7 1.9-24.3-.8-3.4-1.2-7.1-3.1-9.9-5.4.1.1-.3 1.1-.3 1.6-1 4.4.2 9.6 2.7 13.1 1.5 2.1 3.5 3.7 5.5 4z"/>
      <path fill="#F89820" d="M96.7 93.6c-4.4 3.9-10.8 7-17 9.2-12.7 4.5-27.1 5.3-39.7 1.1-5.1-1.7-10.3-4.4-13.6-8.2-1.8-2-3-4.6-3.2-7.3-.3-4.1 1.6-8.2 4.4-11.1 5.3-5.5 13.1-9.4 20.3-12.5.4-.2.8-.4 1.2-.6-3.5 1.3-7 2.8-10.3 4.6-6 3.3-11.8 7.6-15.1 13.4-2.1 3.7-2.6 8.3-1.1 12.3 2.1 5.5 6.9 9.6 11.9 12.1 10.7 5.3 23.3 6.1 34.9 4.2 10.1-1.6 19.9-5.5 27.3-11.3 2.8-2.2 6-5 6.9-8.4-.7.6-1.5 1.1-2.9 1.5-1.9.6-3.3.4-4.2-.1z"/>
      <path fill="#5382A1" d="M84.2 56.4c1.1-2.2 4.4-4.8 5.7-6.2 3.1-3.3 7.8-8.1 4-13.9-1.9-2.9-5.4-3.9-8.7-3.9 0 0 .5-1.5.8-2.6.9-3.3.6-7-.8-10.1-1.5-3.3-4.4-5.9-7.9-6.9-3.2-.9-6.6-.7-9.7.2 0 0 2.2 2 3 3.3 2.2 3.5 2 8-1.1 11.1-1.9 1.9-4.3 3.3-6.6 4.7-6.7 4.1-14.7 6.4-22 10.2-7 3.6-13.3 8.9-16.7 16-3.1 6.5-3.2 14.1-.7 20.6.2.5.3 1 .5 1.5-1.3-3.6-1.8-7.5-1.4-11.4.7-7 4-13.8 9.3-18.7 6.5-6 15-9.6 23.1-13.7 4.7-2.4 9.5-4.7 13.9-7.5 2.1-1.3 4.2-2.8 6.1-4.5 1.3-1.2 2.8-2.9 3.5-4.5 1-2.2.7-4.8-.8-6.6-1.9-2.2-5.1-2.5-7.7-2.1 3.5-.1 7 .8 9.8 2.9 2.5 1.9 3.7 5 3.3 8.1-.4 3.3-2 6.4-3.3 9.4-.9 2.1-1.7 4.2-2.3 6.3 3.4-1.2 7-1.7 10.6-1.5 5.9.3 11.8 2.6 14.4 7.9 2.6 5.3-.2 11.3-5 13.9-3.6 2-7.7 2.6-11.7 3.3.4-.6 1.4-1.5 2-2.3 3.6-4.5 6-10.2 4.3-16z"/>
    </svg>
  ),
  threejs: (props) => (
    <svg viewBox="0 0 128 128" {...props}>
      <path d="M64 12l52 90H12L64 12zm0 24L28 88h72L64 36z" fill="#FFFFFF"/>
    </svg>
  ),
  tailwind: (props) => (
    <svg viewBox="0 0 128 128" {...props}>
      <path d="M37 68c0-16.5 13.5-30 30-30 8.3 0 15.8 3.4 21.2 8.8L99.4 36c-8.3-8.3-19.8-13.5-32.4-13.5C40.4 22.5 19 43.9 19 70.5S40.4 118.5 67 118.5c12.6 0 24.1-5.2 32.4-13.5l-11.2-10.8C82.8 99.6 75.3 103 67 103c-16.5 0-30-13.5-30-35z" fill="#06B6D4" opacity="0.8"/>
      <path d="M91 60c0 16.5-13.5 30-30 30-8.3 0-15.8-3.4-21.2-8.8L28.6 92c8.3 8.3 19.8 13.5 32.4 13.5 26.6 0 48-21.4 48-48S87.6 9.5 61 9.5c-12.6 0-24.1 5.2-32.4 13.5l11.2 10.8C45.2 28.4 52.7 25 61 25c16.5 0 30 13.5 30 35z" fill="#38BDF8"/>
    </svg>
  ),
  git: (props) => (
    <svg viewBox="0 0 128 128" {...props}>
      <path fill="#F05032" d="M117.5 60.7L67.3 10.5c-1.8-1.8-4.7-1.8-6.5 0L50.2 21.1l11.9 11.9c1.6-.5 3.5-.2 4.9 1.1 1.4 1.4 1.7 3.3 1.1 4.9l11.9 11.9c1.6-.6 3.5-.3 4.9 1.1 1.9 1.9 1.9 5.1 0 7.1-1.9 1.9-5.1 1.9-7.1 0-1.4-1.4-1.7-3.3-1.1-4.9L64.9 41.3c-.6.6-1.5.9-2.4.9s-1.8-.3-2.4-.9c-1.4-1.4-1.7-3.3-1.1-4.9L47.1 24.5 10.5 61.1c-1.8 1.8-1.8 4.7 0 6.5l50.2 50.2c1.8 1.8 4.7 1.8 6.5 0l50.2-50.2c1.9-1.7 1.9-4.7.1-6.9zM62.5 91.7c-1.9 1.9-5.1 1.9-7.1 0-1.9-1.9-1.9-5.1 0-7.1 1.9-1.9 5.1-1.9 7.1 0 2 2 2 5.1 0 7.1z"/>
    </svg>
  ),
  figma: (props) => (
    <svg viewBox="0 0 128 128" {...props}>
      <path d="M44 26c0-7.7 6.3-14 14-14h12c7.7 0 14 6.3 14 14s-6.3 14-14 14H58c-7.7 0-14-6.3-14-14z" fill="#F24E1E"/>
      <path d="M70 40H58c-7.7 0-14 6.3-14 14s6.3 14 14 14h12c7.7 0 14-6.3 14-14S77.7 40 70 40z" fill="#A259FF"/>
      <path d="M44 82c0-7.7 6.3-14 14-14h12V96c0 7.7-6.3 14-14 14s-14-6.3-14-14V82z" fill="#0ACF83"/>
      <path d="M70 68c7.7 0 14 6.3 14 14s-6.3 14-14 14-14-6.3-14-14 6.3-14 14-14z" fill="#1ABC9C"/>
      <path d="M84 54c0-7.7-6.3-14-14-14H58v28h12c7.7 0 14-6.3 14-14z" fill="#FF7262"/>
    </svg>
  )
};

export const Technologies: React.FC = () => {
  const row1Skills = [
    { name: 'React', icon: Icons.react },
    { name: 'Node.js', icon: Icons.node },
    { name: 'MongoDB', icon: Icons.mongodb },
    { name: 'Three.js', icon: Icons.threejs },
    { name: 'Git', icon: Icons.git },
    { name: 'Figma', icon: Icons.figma }
  ];

  const row2Skills = [
    { name: 'JavaScript', icon: Icons.javascript },
    { name: 'Express', icon: Icons.express },
    { name: 'C++', icon: Icons.cpp },
    { name: 'Java', icon: Icons.java },
    { name: 'Tailwind CSS', icon: Icons.tailwind },
    { name: 'React', icon: Icons.react }
  ];

  // Repeat items 4 times to fill horizontal screen seamlessly in loop
  const marqueeRow1 = [...row1Skills, ...row1Skills, ...row1Skills, ...row1Skills];
  const marqueeRow2 = [...row2Skills, ...row2Skills, ...row2Skills, ...row2Skills];

  return (
    <section id="skills" className="relative w-full bg-bg-primary py-16 px-6 md:px-12 lg:px-20 overflow-hidden border-t border-white/5 transition-colors duration-500">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[200px] radial-glow-green opacity-25 pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-left mb-10">
          <p className="text-sm font-semibold tracking-widest text-brand-green uppercase mb-2">03 / Stack</p>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-text-black tracking-tight">Technologies & Skills</h2>
        </div>

        {/* Marquee Infinite Scrolling Rows Container */}
        <div className="flex flex-col gap-6 relative z-10 w-full overflow-hidden py-4">
          
          {/* Row 1: Scrolling Left */}
          <div className="w-full overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)] -mx-4 px-4">
            <div className="flex gap-6 animate-marquee-left whitespace-nowrap py-2">
              {marqueeRow1.map((skill, index) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    key={`${skill.name}-row1-${index}`}
                    className="w-16 h-16 md:w-20 md:h-20 aspect-square flex items-center justify-center bg-bg-secondary/40 border border-white/5 rounded-2xl shadow-md transition-all duration-300 hover:scale-110 hover:border-brand-green/20 cursor-pointer flex-shrink-0"
                    title={skill.name}
                  >
                    <IconComponent className="w-8 h-8 md:w-10 md:h-10 object-contain filter drop-shadow-sm" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Row 2: Scrolling Right */}
          <div className="w-full overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)] -mx-4 px-4">
            <div className="flex gap-6 animate-marquee-right whitespace-nowrap py-2">
              {marqueeRow2.map((skill, index) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    key={`${skill.name}-row2-${index}`}
                    className="w-16 h-16 md:w-20 md:h-20 aspect-square flex items-center justify-center bg-bg-secondary/40 border border-white/5 rounded-2xl shadow-md transition-all duration-300 hover:scale-110 hover:border-brand-green/20 cursor-pointer flex-shrink-0"
                    title={skill.name}
                  >
                    <IconComponent className="w-8 h-8 md:w-10 md:h-10 object-contain filter drop-shadow-sm" />
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Technologies;
