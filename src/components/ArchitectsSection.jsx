import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTeam } from '../redux/slices/teamSlice';


export default function ArchitectsSection() {
  const dispatch = useDispatch();
  const { architects: dbArchitects, loading } = useSelector((state) => state.team);
  
  // Filter visible members from Redux state
  const visibleArchitects = dbArchitects.filter(a => a.isVisible !== false);
  
  // Entirely hide the section if there are no visible architects
  if (!loading && visibleArchitects.length === 0) {
    return null;
  }

  const architects = visibleArchitects;
  
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const IMAGE_BASE_URL = API_URL.replace('/api', '');

  const getImageUrl = (img) => {
    if (!img) return '';
    if (img.startsWith('/uploads') || img.startsWith('uploads/')) {
      const path = img.startsWith('/') ? img : `/${img}`;
      return `${IMAGE_BASE_URL}${path}`;
    }
    return img;
  };

  useEffect(() => {
    dispatch(fetchTeam());
  }, [dispatch]);

  return (
    <section id="architects" className="py-24 px-6 md:px-16 border-t-4 border-white/10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-blue-500/5 blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20 text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
            The Team
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto md:mx-0">
          {architects.map((person, idx) => (
            <div key={idx} className="group relative">
              <div className="relative bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden hover:border-blue-500/20 transition-all duration-700">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  <img 
                    src={getImageUrl(person.image)} 
                    alt={person.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  
                  {/* Social Overlay */}
                  <div className="absolute bottom-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-3 group-hover:translate-x-0 transition-all duration-500">
                    {/* Handle Fallback Socials */}
                    {person.socials && Object.entries(person.socials).map(([platform, link]) => (
                      <a 
                        key={platform} 
                        href={link}
                        className="w-7 h-7 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-500 hover:text-black transition-all"
                      >
                        <span className="text-[8px] font-bold uppercase">{platform[0]}</span>
                      </a>
                    ))}
                    {/* Handle Database Flattened Socials */}
                    {person.instagram && (
                      <a href={person.instagram} className="w-7 h-7 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-500 hover:text-black transition-all">
                        <span className="text-[8px] font-bold uppercase">i</span>
                      </a>
                    )}
                    {person.linkedin && (
                      <a href={person.linkedin} className="w-7 h-7 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-500 hover:text-black transition-all">
                        <span className="text-[8px] font-bold uppercase">l</span>
                      </a>
                    )}
                    {person.others && (
                      <a href={person.others} className="w-7 h-7 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-500 hover:text-black transition-all">
                        <span className="text-[8px] font-bold uppercase">w</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 md:p-6 relative">
                  <div className="mb-3">
                    <h3 className="text-lg font-bold text-white mb-0.5 group-hover:text-blue-400 transition-colors">
                      {person.name}
                    </h3>
                    <p className="text-blue-500 text-[9px] font-bold tracking-[0.2em] uppercase mb-2">
                      {person.role}
                    </p>
                    <p className="text-zinc-400 text-[11px] leading-relaxed font-light line-clamp-2">
                      {person.description || person.bio}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                    {(person.tags || person.stack)?.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[7.5px] uppercase tracking-widest font-bold text-zinc-500 bg-white/5 px-1.5 py-0.5 rounded border border-white/5">
                        {typeof tag === 'object' ? tag.name : tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative accent */}
              <div className="absolute -inset-1 bg-blue-500/5 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10 rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
