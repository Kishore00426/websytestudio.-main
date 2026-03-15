import React from 'react';
import GridBackground from './GridBackground';

const SOLUTIONS = [
  {
    id: '01',
    badge: 'Custom Design',
    title: 'Professional Online Presence',
    desc: 'Build a portfolio website that reflects your personality and career goals. Make every recruiter visit count.',
    features: [
      'Custom design for your role and industry',
      'Fully responsive across all devices',
      'Fast-loading and SEO-optimized for visibility'
    ]
  },
  {
    id: '02',
    badge: 'Interactive',
    title: 'Stand Out Instantly',
    desc: 'Make a strong first impression in seconds. Your job seeker portfolio website will set you apart from hundreds of similar resumes.',
    features: [
      'Unique layout that highlights your individuality',
      'Interactive project sections recruiters love to explore',
      'Includes your professional domain name'
    ]
  },
  {
    id: '03',
    badge: 'SEO Ready',
    title: 'Get Found by Recruiters',
    desc: "Be discoverable even when you're not applying. Your portfolio website will make you visible on Google when recruiters search for candidates like you.",
    features: [
      'SEO-ready content for your skills and job role',
      'One-click shareable link for applications and DMs',
      'Track visits and engagement easily'
    ]
  },
  {
    id: '04',
    badge: 'Live Demos',
    title: 'Showcase Your Best Work',
    desc: "Show, don't just tell. Let recruiters see the impact of your work through live examples.",
    features: [
      'Live project demos and case studies',
      'Resume download option for easy access',
      'Direct contact buttons for email or WhatsApp'
    ]
  }
];

const CheckIcon = () => (
  <svg
    className="w-5 h-5 text-blue-400 mt-0.5 shrink-0"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
  </svg>
);

export default function SolutionSection() {
  return (
    <section id="services" className="py-24 px-6 md:px-16 border-t-4 border-white/10 relative">
      
      {/* Background Glow - Expanded White Gradient */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-white/[0.04] blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-20 text-left">
          <span className="text-blue-500 text-xs tracking-[0.2em] uppercase font-bold mb-4 block">
            The Solution
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
            Get Interview Calls With <br className="hidden md:block" />
            <span className="text-zinc-500">Our Portfolio Website</span>
          </h2>
          <p className="text-zinc-400 mt-8 max-w-2xl text-base sm:text-lg font-light md:mx-0">
            By showcasing your skills, projects, and achievements through a professional portfolio website that helps recruiters understand your profile faster.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SOLUTIONS.map((item) => (
            <div 
              key={item.id}
              className="group relative bg-white/[0.02] border border-white/10 p-8 md:p-10 rounded-2xl flex flex-col justify-between 
                         hover:bg-white/[0.04] hover:border-white/20 transition-all duration-500 overflow-hidden"
            >
              <div>
                <div className="flex justify-between items-center mb-8">
                  <span className="text-zinc-800 text-4xl sm:text-5xl font-bold tracking-tighter">
                    {item.id}
                  </span>
                  <span className="px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-[9px] sm:text-[10px] font-bold tracking-widest uppercase">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight leading-snug">
                  {item.title}
                </h3>
                  
                <p className="text-zinc-400 leading-relaxed mb-8 font-light">
                  {item.desc}
                </p>
                
                <ul className="space-y-4">
                  {item.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-zinc-300 text-sm md:text-base font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Subtle hover gradient */}
              <div className="absolute inset-0 z-[-1] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none 
                              bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
