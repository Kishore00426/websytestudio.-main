import React, { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function PricingPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/pricing`);
      if (response.ok) {
        const data = await response.json();
        setPlans(data);
      } else {
        setError('Failed to load pricing plans');
      }
    } catch (err) {
      setError('Connection refused. Is the API running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 md:px-16 relative min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-blue-500 text-xs tracking-[0.2em] uppercase font-bold mb-4 block">
            Pricing Plans
          </span>
          <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tighter mb-8">
            Invest in Your <br />
            <span className="text-blue-500 italic">Future Career</span>
          </h1>
          <p className="text-zinc-500 text-lg font-light max-w-2xl mx-auto leading-relaxed">
            Transparent pricing for career-defining portfolios. We build your unfair advantage in record time.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-[600px] bg-white/[0.02] border border-white/10 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20 bg-red-500/5 border border-red-500/10 rounded-3xl">
            <p className="text-red-400 font-medium mb-4">{error}</p>
            <button onClick={fetchPlans} className="text-white bg-red-500/20 px-6 py-2 rounded-xl text-sm font-bold uppercase tracking-widest border border-red-500/20 hover:bg-red-500/30 transition-all">Retry Synchronization</button>
          </div>
        ) : plans.length === 0 ? (
          <div className="text-center py-24 bg-white/[0.02] border border-white/10 rounded-[3rem]">
            <p className="text-zinc-600 font-black tracking-widest uppercase mb-4 text-xs italic opacity-50">Catalogue Empty</p>
            <p className="text-zinc-500 text-sm">No pricing models currently active in the database.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div key={plan._id} className={`relative flex flex-col p-10 rounded-3xl border transition-all duration-500 ${
                plan.showOffTag 
                  ? 'bg-blue-500/5 border-blue-500/30 scale-105 z-10 shadow-[0_40px_100px_rgba(37,99,235,0.1)]' 
                  : 'bg-white/[0.02] border-white/10 hover:border-white/20'
              }`}>
                {plan.showOffTag && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-500 text-black text-[10px] font-bold uppercase tracking-widest rounded-full">
                    Recommended
                  </span>
                )}

                <div className="mb-8">
                  <h3 className="text-white text-2xl font-bold mb-2">{plan.title}</h3>
                  <p className="text-zinc-500 text-xs font-light">{plan.specialOfferTagline || 'Custom strategy for your goal'}</p>
                </div>

                <div className="mb-10 flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-bold text-white tracking-tight">${plan.offerPrice}</span>
                  <span className="text-zinc-600 text-sm font-light">/ project</span>
                </div>

                <ul className="space-y-4 mb-12 flex-grow">
                  {plan.coveragePoints && plan.coveragePoints.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-zinc-400 text-sm font-light leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-xl font-bold text-sm transition-all duration-300 ${
                  plan.showOffTag 
                    ? 'bg-blue-500 text-white hover:bg-blue-600 shadow-[0_0_20px_rgba(59,130,246,0.2)]' 
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                }`}>
                  Get Started Now
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
