import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const FALLBACK_PRICING = [
  {
    title: 'Starter Build',
    offerPrice: 799,
    specialOfferTagline: 'Perfect for graduates',
    description: 'Get your career moving with a professional 4-section portfolio built in 3 days.'
  },
  {
    title: 'Professional',
    offerPrice: 1499,
    specialOfferTagline: 'For senior engineers',
    description: 'Advanced interactions, CMS integration, and full hosting setup in 5 days.'
  },
  {
    title: 'Elite Custom',
    offerPrice: 'Custom',
    specialOfferTagline: 'Agency-level branding',
    description: 'Unlimited sections, 3D interactions, and professional copywriting for top talent.'
  }
];

export default function PricingCarousel() {
  const scrollRef = useRef(null);
  const [pricing, setPricing] = useState(FALLBACK_PRICING);
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const response = await fetch(`${API_URL}/pricing`);
        if (response.ok) {
          const data = await response.json();
          if (data.length > 0) setPricing(data);
        }
      } catch (err) {
        console.log('Using local fallback for pricing');
      }
    };
    fetchPricing();
  }, [API_URL]);

  return (
    <section id="pricing-carousel" className="py-24 px-6 md:px-16 border-t-4 border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="text-left">
            <span className="text-blue-500 text-xs tracking-[0.2em] uppercase font-bold mb-4 block">
              Flexible Plans
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
              Pricing <br />
              <span className="text-zinc-500">Highlights</span>
            </h2>
          </div>
          
          <Link 
            to="/pricing"
            className="inline-flex items-center gap-2 text-blue-400 font-bold text-sm tracking-widest uppercase hover:text-blue-300 transition-colors group"
          >
            View Full Pricing
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {pricing.map((item, idx) => (
            <div 
              key={idx} 
              className="min-w-[280px] md:min-w-[400px] snap-center bg-white/[0.02] border border-white/10 p-8 rounded-3xl hover:bg-white/[0.04] hover:border-blue-500/20 transition-all duration-500"
            >
              <div className="mb-6">
                <h3 className="text-white text-xl font-bold mb-1">{item.title}</h3>
                <p className="text-zinc-500 text-[10px] font-bold tracking-widest uppercase">{item.specialOfferTagline || 'Custom strategy'}</p>
              </div>

              <div className="text-3xl font-bold text-white mb-4">
                {typeof item.offerPrice === 'number' ? `$${item.offerPrice}` : item.offerPrice}
              </div>
              
              <p className="text-zinc-400 text-sm font-light leading-relaxed mb-8">
                {item.description}
              </p>

              <Link 
                to="/pricing"
                className="inline-block text-blue-500 text-[10px] font-bold tracking-[0.2em] uppercase hover:text-white transition-colors"
              >
                Learn More →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
