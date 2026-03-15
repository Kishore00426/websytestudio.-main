import React from 'react';
import andromedaLogo from '../assets/andromeda.png';

export default function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 px-6 md:px-16 relative z-20 border-t border-white/5">
      <div className="mx-auto relative z-10">

        {/* Full Width Footer Content */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">

            {/* Left: Brand info */}
            <div>
              <div className="flex items-center gap-3 mb-8 group/flogo">
                <div className="relative w-10 h-10">
                  <img src={andromedaLogo} alt="Andromeda Logo" className="w-full h-full object-contain group-hover/flogo:rotate-[360deg] transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-blue-500/10 blur-xl rounded-full" />
                </div>
                <div className="text-2xl font-bold text-white tracking-tight">
                  Andro<span className="text-blue-500">meda.</span>
                </div>
              </div>
              <p className="text-zinc-500 max-w-sm text-sm leading-relaxed mb-10">
                Andromeda empowers visionary developers and brands to transform raw ideas into premium, high-impact digital experiences that lead the market.
              </p>

              {/* Social Icons */}
              <div className="flex gap-6">
                {['X', 'I', 'L', 'G'].map((icon) => (
                  <a key={icon} href="#" className="w-5 h-5 text-zinc-500 hover:text-white transition-colors font-bold text-xs flex items-center justify-center">
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Links Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
              <div>
                <h4 className="text-white text-sm font-bold mb-6">Product</h4>
                <div className="flex flex-col gap-4 text-zinc-500 text-sm">
                  <a href="#" className="hover:text-blue-500 transition-colors">Features</a>
                  <a href="#" className="hover:text-blue-500 transition-colors">Pricing</a>
                  <a href="#" className="hover:text-blue-500 transition-colors">Integrations</a>
                  <a href="#" className="hover:text-blue-500 transition-colors">Changelog</a>
                </div>
              </div>
              <div>
                <h4 className="text-white text-sm font-bold mb-6">Resources</h4>
                <div className="flex flex-col gap-4 text-zinc-500 text-sm">
                  <a href="#" className="hover:text-blue-500 transition-colors">Documentation</a>
                  <a href="#" className="hover:text-blue-500 transition-colors">Tutorials</a>
                  <a href="#" className="hover:text-blue-500 transition-colors">Blog</a>
                  <a href="#" className="hover:text-blue-500 transition-colors">Support</a>
                </div>
              </div>
              <div>
                <h4 className="text-white text-sm font-bold mb-6">Company</h4>
                <div className="flex flex-col gap-4 text-zinc-500 text-sm">
                  <a href="#" className="hover:text-blue-500 transition-colors">Pricing</a>
                  <a href="#" className="hover:text-blue-500 transition-colors">Careers</a>
                  <a href="#" className="hover:text-blue-500 transition-colors">Contact</a>
                  <a href="#" className="hover:text-blue-500 transition-colors">Partners</a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-zinc-600 text-xs">
              © {new Date().getFullYear()} Andromeda. All rights reserved.
            </p>
            <div className="flex gap-8 text-xs text-zinc-600 underline underline-offset-4 decoration-zinc-800">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookies Settings</a>
            </div>
          </div>
        </div>

        {/* Large Fading Brand Text */}
        <div className="text-center select-none pointer-events-none mt-12 px-4 overflow-hidden">
          <h2 className="text-[10vw] font-black tracking-tighter leading-none whitespace-nowrap
                         bg-gradient-to-b from-zinc-300/40 via-zinc-800/20 to-transparent 
                         bg-clip-text text-transparent opacity-90 inline-block">
            Andromeda
          </h2>
        </div>
      </div>
    </footer>
  );
}

