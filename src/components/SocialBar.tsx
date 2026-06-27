import React from 'react';
import { FileText } from 'lucide-react';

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

export const SocialBar: React.FC = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/Niranjan-23',
      icon: <GithubIcon className="w-5 h-5" />,
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/niranjan-b',
      icon: <LinkedinIcon className="w-5 h-5" />,
    },
    {
      name: 'Resume',
      url: '/assets/resume.pdf',
      icon: <FileText className="w-5 h-5" />,
      download: 'Niranjan_B_Resume.pdf',
    },
  ];

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:block select-none pointer-events-auto">
      <div className="flex flex-col items-center gap-5 bg-[#18181B]/95 border border-white/10 rounded-full py-6 px-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target={link.download ? undefined : "_blank"}
            rel="noopener noreferrer"
            download={link.download}
            className="text-white/60 hover:text-brand-green hover:scale-115 hover:-translate-y-0.5 transition-all duration-300 relative group cursor-pointer"
          >
            {link.icon}
            {/* Horizontal tooltip popping out to the left */}
            <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded bg-[#111111]/95 border border-white/10 text-[10px] font-bold tracking-wider text-white uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-md">
              {link.name}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default SocialBar;
