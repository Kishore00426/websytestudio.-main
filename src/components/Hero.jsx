import landGif from '../assets/land.gif'




/* ─────────────────── Mouse scroll indicator ─────────────────── */

const MouseIcon = () => (
  <div className="flex items-center justify-center w-6 h-9 rounded-full border border-white/40">
    <div
      className="w-[2px] h-2 bg-white/70 rounded-full"
      style={{ animation: 'scrollDot 2s ease-in-out infinite' }}
    />
  </div>
)

/* ─────────────────── Hero Component ─────────────────── */

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

      {/* ── Land background GIF ── */}
      <img
        src={landGif}
        alt="Land background"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-60 mix-blend-luminosity"
      />

      {/* ── Film-grain texture overlay ── */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none z-[1]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* ── Pitch-black radial vignette (clips mist to dark edges) ── */}
      <div
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background: 'radial-gradient(ellipse 75% 65% at 50% 50%, transparent 0%, rgba(0,0,0,0.50) 55%, rgba(0,0,0,0.90) 80%, #000 100%)',
        }}
      />

      {/* ─────────────── Main content ─────────────── */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">

        {/* Badge pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-10 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-sm text-white/80 font-medium tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block animate-pulse" />
          Job-Winning Portfolio Service
        </div>

        {/* Main heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6 max-w-4xl">
          Land MNC Interview Calls
          <br />
          With Our <span className="italic font-bold">Portfolio <span className="text-blue-500">Websyte</span></span>
        </h1>

        {/* Subtitle */}
        <p className="text-zinc-400 text-xs sm:text-sm md:text-base max-w-lg leading-relaxed mb-10 font-light">
          A recruiter-ready portfolio built for you in just 3 days. Stand out and get noticed by top companies.
        </p>

        {/* CTA buttons */}
        <div className="flex items-center gap-3 flex-wrap justify-center">
          <button className="px-5 py-2.5 sm:px-7 sm:py-3 rounded-md font-medium text-[13px] sm:text-sm text-black bg-white hover:bg-white/90 active:scale-95 transition-all duration-200 shadow-[0_0_30px_rgba(255,255,255,0.15)]">
            Start Your Project
          </button>
          <button className="px-5 py-2.5 sm:px-7 sm:py-3 rounded-md font-medium text-[13px] sm:text-sm text-white border border-white/25 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/40 active:scale-95 transition-all duration-200">
            View Our Work
          </button>
        </div>
      </div>

      {/* ─────────────── Bottom bar ─────────────── */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-10 md:px-16 pb-8">
        <div className="flex items-center justify-between">
          <span className="text-zinc-500 text-xs tracking-widest font-medium italic">Why portfolio?</span>
          <MouseIcon />
          <span className="text-zinc-500 text-xs tracking-widest font-medium italic">scroll down</span>
        </div>
      </div>

      <style>{`
        @keyframes scrollDot {
          0%   { transform: translateY(-4px); opacity: 0; }
          30%  { opacity: 1; }
          100% { transform: translateY(4px); opacity: 0; }
        }
      `}</style>
    </section>
  )
}
