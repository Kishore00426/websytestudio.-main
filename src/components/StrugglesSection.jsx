import React from 'react';
import GridBackground from './GridBackground';

const STRUGGLES = [
  {
    id: '01',
    metric: '7 sec',
    metricSub: 'review time',
    title: 'Visual Boredom vs. The 7-Second Scan',
    desc: 'Recruiters spend seconds on your resume. When it looks like one of 500+ similar applicants, you’re skipped instantly - your real value stays hidden in the stack.',
    status: 'Lost in the noise'
  },
  {
    id: '02',
    metric: '100+',
    metricSub: 'unseen apps',
    title: 'The Endless Void of Silent Applications',
    desc: 'You apply to hundreds, ask for referrals, and wait. But without a way to prove your work at a glance, the callbacks never come and your networking efforts fail.',
    status: 'Effort goes unnoticed'
  },
  {
    id: '03',
    metric: '89%',
    metricSub: 'overlooked',
    title: 'The 2-Page Limit on Your Potential',
    desc: 'A plain resume can’t show how you think or what you’ve built. It hides your creativity and problem-solving, causing 89% of skilled talent to feel completely overlooked.',
    status: 'Potential stays invisible'
  },
  {
    id: '04',
    metric: '3x',
    metricSub: 'higher odds',
    title: 'The Recognition Gap in Presentation',
    desc: 'Work sitting in folders or GitHub goes unseen. In the end, it’s not just about who is more skilled, but who presents themselves better to those who matter.',
    status: 'Presentation beats skill'
  }
];

export default function StrugglesSection() {
  return (
    <section id="struggles" className="py-24 px-6 md:px-16 border-t-4 border-white/10 relative">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="mb-20">
          <span className="text-blue-500 text-xs tracking-[0.2em] uppercase font-bold mb-4 block">
            The Reality
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
            The Struggles <br />
            <span className="text-zinc-500">Job Seekers Face</span>
          </h2>
          <p className="text-zinc-400 mt-8 max-w-2xl text-base sm:text-lg font-light md:mx-0">
            Most job seekers today are skilled. They know the tools. They’ve done the projects. Yet… interview calls never come.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STRUGGLES.map((item) => (
            <div
              key={item.id}
              className="group relative bg-[#0a0a0a] border border-white/10 p-8 flex flex-col justify-between 
                         hover:bg-[#111] hover:border-blue-500/20 transition-all duration-500 rounded-px"
            >
              <div>
                {/* ID & Metric */}
                {/* ID & Metric */}
                <div className="flex justify-between items-center mb-8">
                  <span className="text-zinc-800 text-4xl sm:text-5xl font-bold tracking-tighter group-hover:text-zinc-700 transition-colors">
                    {item.id}
                  </span>
                  <div className="flex flex-col items-end">
                    <span className="text-blue-500 text-lg sm:text-xl font-bold tracking-tighter">
                      {item.metric}
                    </span>
                    <span className="text-zinc-600 text-[8px] uppercase tracking-widest font-bold">
                      {item.metricSub}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-4 tracking-tight leading-snug">
                  {item.title}
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light">
                  {item.desc}
                </p>
              </div>

              {/* Bottom Status */}
                <div className="pt-6 border-t border-zinc-800 flex justify-between items-center">
                  <div>
                    <span className="text-zinc-600 text-[10px] font-bold tracking-[0.2em] uppercase block mb-1">
                      The Result
                    </span>
                    <p className="text-zinc-400 text-sm font-medium italic">
                      {item.status}
                    </p>
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500/20 group-hover:bg-blue-500 group-hover:shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-300" />
                </div>
              {/* Subtle Glow Hover effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(59, 130, 246, 0.05) 0%, transparent 80%)'
                }}
              />
            </div>
          ))}
        </div>
        <div className='text-center mt-20 text-white text-base sm:text-xl md:text-2xl max-w-[100%] font-light'>This is the reality. Every job seeker faces it.</div>
      </div>
    </section>
  );
}
