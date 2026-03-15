import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import andromedaLogo from '../assets/andromeda.png'

const NAV_LINKS = [
  { name: 'Home', path: '/', id: 'home' },
  { name: 'Work', path: '/works', id: 'works' },
  { name: 'Pricing', path: '/pricing', id: 'pricing' },
  { name: 'Contact', path: '/contact', id: 'contact' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const lastScrollY = useRef(0)
  const location = useLocation()
  const navigate = useNavigate()
  const [hasDevToken, setHasDevToken] = useState(false)

  // Sync session state on route changes AND proactively every 500ms when on /developer
  useEffect(() => {
    const checkToken = () => {
      const token = !!sessionStorage.getItem('dev_token')
      if (token !== hasDevToken) setHasDevToken(token)
    }
    
    checkToken() // Initial check
    
    // Only poll when on the developer page to keep performance optimal
    let interval
    if (location.pathname === '/developer') {
      interval = setInterval(checkToken, 500)
    }
    
    return () => clearInterval(interval)
  }, [location.pathname, hasDevToken])

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
        setVisible(false)
      } else {
        setVisible(true)
      }

      lastScrollY.current = currentScrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])


  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const isActive = (link) => {
    return location.pathname === link.path
  }

  const isDeveloperPage = location.pathname === '/developer'

  const handleLogout = () => {
    sessionStorage.removeItem('dev_token')
    navigate('/')
  }

  return (
    <>
      {/* ── Main bar ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-16 py-5 transition-all duration-300 ease-in-out bg-transparent ${visible ? 'translate-y-0' : '-translate-y-full'
          }`}
      >

        {/* Logo */}
        <Link to="/" className="text-white font-bold text-xl tracking-tight select-none z-40 focus:outline-none flex items-center gap-3 group/logo">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <img src={andromedaLogo} alt="Andromeda Logo" className="w-full h-full object-contain group-hover/logo:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-blue-500/20 blur-xl opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500" />
          </div>
          <span className="relative">Andro<span className="text-blue-500">meda.</span></span>
          {isDeveloperPage && (
            <span className="text-zinc-500 ml-2 mt-2 text-xs font-black uppercase tracking-widest opacity-50">
              {">>"} Developer Area
            </span>
          )}
        </Link>

        {/* Center links - Capsule Design */}
        {!isDeveloperPage && (
          <div className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2">
            <ul className="flex items-center gap-1 px-1.5 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
              {NAV_LINKS.map((link) => {
                const active = isActive(link)
                return (
                  <li key={link.name}>
                    {link.path.startsWith('/#') ? (
                      <a
                        href={link.path}
                        className={`px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${active
                          ? 'text-black bg-white shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                          : 'text-white/50 hover:text-white hover:bg-white/10'
                          }`}
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        to={link.path}
                        className={`px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${active
                          ? 'text-black bg-white shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                          : 'text-white/50 hover:text-white hover:bg-white/10'
                          }`}
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        {/* Desktop CTA / Terminate Session */}
        {!isDeveloperPage ? (
          <a
            href="#"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-sm text-white/80 font-medium hover:bg-blue-500/10 hover:border-blue-500/40 hover:text-white transition-all duration-200"
          >
            Let's Talk
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        ) : (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-xl pointer-events-none select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-emerald-500/80 text-[8px] tracking-[0.2em] uppercase font-black">
              System Operational
            </span>
          </div>
        )}

        {/* Hamburger / close — mobile only */}
        {!isDeveloperPage && (
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden relative z-40 flex flex-col justify-center items-center w-8 h-8 gap-1.5 focus:outline-none"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-px bg-white/80 transition-all duration-300 origin-center ${open ? 'w-5 rotate-45 translate-y-[5px]' : 'w-5'}`}
            />
            <span
              className={`block h-px bg-white/80 transition-all duration-300 ${open ? 'w-5 opacity-0' : 'w-4'}`}
            />
            <span
              className={`block h-px bg-white/80 transition-all duration-300 origin-center ${open ? 'w-5 -rotate-45 -translate-y-[5px]' : 'w-5'}`}
            />
          </button>
        )}
      </nav>

      {/* ── Mobile Backdrop (Click to close) ── */}
      {open && (
        <div
          className="fixed inset-0 z-[85] md:hidden bg-transparent"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ── Mobile drawer — 70% Overlay ── */}
      <div
        className={`fixed top-0 left-0 right-0 z-[90] md:hidden transition-all duration-500 ease-in-out ${open ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-4'
          }`}
        style={{
          background: 'rgba(0,0,0,0.98)',
          backdropBlur: '12px',
          height: '70vh',
          borderBottom: '1px solid rgba(255,255,255,0.05)'
        }}
      >
        <div className="flex flex-col h-full items-center justify-center p-6 pt-20">
          <ul className="flex flex-col items-center gap-6 mb-10 text-center">
            {NAV_LINKS.map((link, i) => {
              const active = isActive(link)
              return (
                <li key={link.name}
                  className={`transition-all duration-500 ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: open ? `${i * 70 + 100}ms` : '0ms' }}
                >
                  {link.path.startsWith('/#') ? (
                    <a
                      href={link.path}
                      onClick={() => setOpen(false)}
                      className={`block text-lg font-medium tracking-wide transition-colors duration-300 ${active ? 'text-blue-500' : 'text-white/60 hover:text-white'
                        }`}
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.path}
                      onClick={() => setOpen(false)}
                      className={`block text-lg font-medium tracking-wide transition-colors duration-300 ${active ? 'text-blue-500' : 'text-white/60 hover:text-white'
                        }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>

          <div className={`transition-all duration-500 delay-[400ms] ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-xs text-white font-medium hover:bg-blue-500/10 hover:border-blue-500/40 transition-all duration-300"
            >
              Let's Talk
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
