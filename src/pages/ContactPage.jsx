import React, { useEffect } from 'react';
import contactVisual from '../assets/contact_page_visual.png'; // Assuming I'll move it here

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-48 px-6 md:px-16 lg:px-24 bg-black min-h-screen relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 blur-[150px] rounded-full -mr-64 -mt-64 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-500/5 blur-[150px] rounded-full -ml-64 -mb-64 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Top Section: Catchy Header + Socials */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-32 pt-12">
          <div className="max-w-2xl">
            <div className="bg-emerald-400/10 border border-emerald-400/20 px-4 py-1.5 rounded-full w-fit mb-8">
              <span className="text-emerald-400 text-[10px] uppercase font-black tracking-[0.3em]">Communication Portal</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-none">
              Get in<br />
              <span className="text-blue-500">Touch</span>
            </h1>
          </div>

          <div className="lg:max-w-md pt-4">
            <p className="text-zinc-500 text-sm md:text-base leading-relaxed mb-10 font-medium">
              We're ready to engineer your unique digital presence. Whether it's a dedicated portfolio, an immersive brand experience, or an AI-driven platform, our architects are standing by.
            </p>

            <div className="flex items-center gap-6">
              {[
                { name: 'X', path: 'M1.2 2h4.5l3.2 5 3.2-5h4.5l-5 7.8 5.5 8.2h-4.5l-3.7-5.5-3.7 5.5h-4.5l5.5-8.2-4.5-7.8z' },
                { name: 'IN', path: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' },
                { name: 'IG', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' }
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition-all duration-300 group"
                >
                  <svg className="w-5 h-5 fill-zinc-500 group-hover:fill-white transition-colors" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Section: Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {[
            { label: 'Headquarters', value: 'Somewhere in the World', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' },
            { label: 'Identity Node', value: 'hello@websytestudio.com', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
            { label: 'Audio Bridge', value: '+00 000 00 000', icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' },
            { label: 'Active Cycle', value: '10:00 AM - 06:00 PM', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' }
          ].map((card, idx) => (
            <div key={idx} className="group p-8 bg-white/[0.02] border border-white/5 rounded-[2.5rem] hover:bg-white/[0.04] hover:border-blue-500/20 transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-blue-600 transition-all duration-500">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20 group-hover:bg-blue-500 transition-colors duration-500">
                <svg className="w-6 h-6 text-blue-500 group-hover:text-white transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={card.icon} />
                </svg>
              </div>

              <p className="text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-1">{card.label}</p>
              <h4 className="text-white font-bold text-sm tracking-tight">{card.value}</h4>
            </div>
          ))}
        </div>

        {/* Bottom Section: Image + Form */}
        <div className="bg-white/[0.02] border border-white/5 border-t-white/10 rounded-[4rem] p-4 md:p-8 lg:p-12 backdrop-blur-3xl overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            {/* Left Column: Visual */}
            <div className="relative group">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10 relative">
                <img
                  src={contactVisual}
                  alt="Contact Visual"
                  className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-10 left-10 right-10">
                  <p className="text-blue-500 text-[10px] uppercase font-black tracking-[0.3em] mb-3">Partnering Phase</p>
                  <h3 className="text-white text-3xl font-black leading-tight">
                    LET'S CO-CREATE <br />
                    YOUR SYSTEM
                  </h3>
                </div>
              </div>

              <div className="mt-8 p-8 bg-white/5 border border-white/5 rounded-[2.5rem] flex items-center justify-between group-hover:border-blue-500/30 transition-all duration-500">
                <div>
                  <p className="text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-1">Collaboration Hub</p>
                  <h4 className="text-white font-bold text-sm">collabs@websytestudio.com</h4>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </div>
              </div>
            </div>

            {/* Right Column: High-End Form */}
            <div className="py-8 flex flex-col justify-center">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-zinc-600 text-[10px] uppercase font-black tracking-widest ml-2">Initial Name</label>
                    <input type="text" placeholder="Enter first name" className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-5 text-white outline-none focus:border-blue-500/50 transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-zinc-600 text-[10px] uppercase font-black tracking-widest ml-2">Sequence Name</label>
                    <input type="text" placeholder="Enter last name" className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-5 text-white outline-none focus:border-blue-500/50 transition-all" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-zinc-600 text-[10px] uppercase font-black tracking-widest ml-2">Comm Link</label>
                    <input type="email" placeholder="Enter email address" className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-5 text-white outline-none focus:border-blue-500/50 transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-zinc-600 text-[10px] uppercase font-black tracking-widest ml-2">Direct Channel</label>
                    <input type="tel" placeholder="Enter phone number" className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-5 text-white outline-none focus:border-blue-500/50 transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-zinc-600 text-[10px] uppercase font-black tracking-widest ml-2">Transmission Data</label>
                  <textarea rows="5" placeholder="Define your architectural needs..." className="w-full bg-white/5 border border-white/5 rounded-3xl px-6 py-6 text-white outline-none focus:border-blue-500/50 transition-all resize-none"></textarea>
                </div>

                <div className="flex items-center gap-4 mb-4 group cursor-pointer">
                  <input type="checkbox" className="w-6 h-6 rounded-lg bg-white/5 border-white/10 accent-blue-600 cursor-pointer" />
                  <p className="text-zinc-500 text-xs font-medium group-hover:text-zinc-300 transition-colors">I synchronize with the Terms of Use and Privacy Directives</p>
                </div>

                <button className="w-full py-6 rounded-[2rem] bg-zinc-100 hover:bg-white text-black font-black text-[12px] uppercase tracking-[0.4em] transition-all hover:shadow-[0_20px_40px_rgba(255,255,255,0.1)] active:scale-95">
                  Execute Transmission
                </button>
              </form>
            </div>
          </div>

          {/* Decorative Grid */}
          <div className="absolute top-0 right-0 w-1/3 h-full pointer-events-none disabled">
            <div className="w-full h-full bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:40px_40px] opacity-[0.03]" />
          </div>
        </div>
      </div>
    </div>
  );
}
