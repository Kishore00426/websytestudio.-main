import React from 'react';

const WITHOUT_POINTS = [
  'Recruiter spends 7 seconds on average',
  'You look like every other candidate',
  'Hard to prove your skills',
  'Dependent on luck or referrals',
  'Limited to resume text',
  'Easily forgotten',
  'No visibility'
];

const WITH_POINTS = [
  'Recruiter spends 3 minutes on average',
  'You instantly stand out from 1000s of applicants',
  'Show real proof through projects',
  'Attracts opportunities organically',
  'Builds trust through visuals & results',
  'Professionally memorable',
  'Works 24/7 to showcase your value'
];

const CrossIcon = () => (
  <svg className="w-5 h-5 text-red-500/50 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
  </svg>
);

export default function ComparisonSection() {
  return (
    <section id="about" className="py-24 px-6 md:px-16 border-t-4 border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="text-left mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tighter">
            Invisible to <span className="text-blue-500 italic">Irresistible</span>
          </h2>
          <p className="text-zinc-500 mt-6 text-base sm:text-lg font-light max-w-2xl">
            The difference between a ignored resume and a booked interview is how you present your story.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* WITHOUT PORTFOLIO */}
          <div className="group relative bg-white/[0.02] border border-white/5 rounded-3xl p-8 md:p-12 transition-all duration-500 hover:bg-white/[0.03] overflow-hidden">
            <h3 className="text-zinc-600 text-[10px] tracking-[0.3em] uppercase font-bold mb-8">
              Without Portfolio
            </h3>
            <div className="space-y-6">
              {WITHOUT_POINTS.map((point, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <CrossIcon />
                  <span className="text-zinc-500 text-sm md:text-base font-light italic">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Red X Watermark */}
            <div className="absolute bottom-6 right-6 opacity-10 pointer-events-none transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
              <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M15 9l-6 6M9 9l6 6" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* WITH YOUR PORTFOLIO */}
          <div className="relative group">
            {/* Spotlight Glow */}
            <div className="absolute -inset-px bg-gradient-to-br from-blue-500/20 to-transparent rounded-3xl blur-sm opacity-50 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative h-full bg-white/[0.04] border border-blue-500/30 rounded-3xl p-8 md:p-12 transition-all duration-500 border-glow overflow-hidden">
              <h3 className="text-blue-400 text-xs tracking-[0.3em] uppercase font-bold mb-8 flex items-center gap-2">
                With Your Portfolio
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              </h3>
              <div className="space-y-6">
                {WITH_POINTS.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-4 transform transition-transform duration-300 group-hover:translate-x-1">
                    <CheckIcon />
                    <span className="text-white text-sm md:text-base font-medium">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* Decorative background element */}
              <div className="absolute bottom-6 right-6 opacity-30 pointer-events-none transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .border-glow:hover {
          border-color: rgba(59, 130, 246, 0.5);
          box-shadow: 0 0 40px rgba(59, 130, 246, 0.1);
        }
      `}</style>
    </section>
  );
}
