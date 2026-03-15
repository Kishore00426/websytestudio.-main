import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function FloatingAction() {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleClick = () => {
    if (window.innerWidth < 768) {
      // Mobile: Navigate to contact
      navigate('/contact');
    } else {
      // Laptop/Tablet: Scroll to top
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  // Hide on contact page (mobile) and developer page completely to avoid redundancy
  if (location.pathname === '/developer') return null;
  if (location.pathname === '/contact' && window.innerWidth < 768) return null;

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-8 right-8 z-[90] p-4 rounded-full bg-blue-500 text-white shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-500 hover:scale-110 active:scale-95 group ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
      }`}
      aria-label={window.innerWidth < 768 ? 'Message' : 'Go to Top'}
    >
      {/* Laptop/Tablet: Arrow Up Icon */}
      <div className="hidden md:block">
        <svg 
          width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
          className="group-hover:-translate-y-1 transition-transform"
        >
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </div>

      {/* Mobile: Message Icon */}
      <div className="md:hidden">
        <svg 
          width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </div>

      {/* Subtle Glow */}
      <div className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity -z-10" />
    </button>
  );
}
