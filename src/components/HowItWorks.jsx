import React from 'react';

const STEPS = [
  {
    number: '01',
    title: 'Discovery & Audit',
    desc: 'We start by diving deep into your experience, goals, and the specific roles you’re targeting to build a unique narrative.',
    tags: ['Brand Strategy', 'Profile Audit']
  },
  {
    number: '02',
    title: 'Strategic Narrative',
    desc: 'Instead of just listing tasks, we craft stories that highlight your problem-solving impact and creative potential.',
    tags: ['Storyboarding', 'Content Design']
  },
  {
    number: '03',
    title: 'Premium Crafting',
    desc: 'Our design team builds your custom portfolio with high-end aesthetics, smooth animations, and perfect UX.',
    tags: ['UI/UX Build', 'Interaction']
  },
  {
    number: '04',
    title: 'Launch & Optimize',
    desc: 'We deploy your site, optimize it for all devices, and ensure you have the tools to stand out from day one.',
    tags: ['Deployment', 'SEO Ready']
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 md:px-16 border-t-4 border-white/10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20">
          <span className="text-blue-500 text-xs tracking-[0.2em] uppercase font-bold mb-4 block">
            The Process
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
            How We Build Your <br />
            <span className="text-zinc-500">Unfair Advantage</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, idx) => (
            <div key={idx} className="group relative">
              {/* Connector line for desktop */}
              {idx < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[calc(100%+1rem)] w-full h-[1px] bg-gradient-to-r from-blue-500/30 to-transparent" />
              )}
              
              <div className="flex flex-col h-full bg-white/[0.02] border border-white/5 rounded-3xl p-8 hover:bg-white/[0.04] hover:border-blue-500/20 transition-all duration-500">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-black transition-all duration-500">
                  <span className="text-blue-400 font-bold group-hover:text-black transition-colors">{step.number}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-4 tracking-tight">
                  {step.title}
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-8 flex-grow">
                  {step.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {step.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 bg-white/5 px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
