import spaceGif from '../assets/space.gif';

export default function CTASection() {
  return (
    <section id="contact" className="py-32 px-6 md:px-16 border-t-4 border-white/10 relative overflow-hidden bg-zinc-950">
      {/* Background GIF */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src={spaceGif} 
          alt="" 
          className="w-full h-full object-cover opacity-60 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-zinc-950" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 text-center">

        <div className="relative mb-16">
          <span className="text-blue-500 text-xs tracking-[0.3em] uppercase font-bold mb-6 block">
            Ready to Stand Out?
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter leading-[1.05] mb-10">
            Stop Sending <span className="text-zinc-500">Resumes.</span> <br />
            Start Sending <span className="text-blue-500 italic">Proof.</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-xl md:text-2xl font-light max-w-3xl mx-auto leading-relaxed">
            Get your recruiter-ready portfolio built and live in just <span className="text-white font-medium">3 days</span>. Your dream role is one click away.
          </p>
        </div>

        {/* Major CTA Button */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <a
            href="#"
            className="group relative px-8 py-4 sm:px-10 sm:py-5 rounded-full bg-blue-500 text-white font-bold text-base sm:text-lg overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(59,130,246,0.3)]"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              Book Your 3-Day Build
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          </a>
          
          <a
            href="#"
            className="px-8 py-4 sm:px-10 sm:py-5 rounded-full border border-white/10 bg-white/5 text-white/80 font-bold text-base sm:text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300"
          >
            View Live Examples
          </a>
        </div>

      </div>
    </section>
  );
}
