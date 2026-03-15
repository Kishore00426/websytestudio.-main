import React, { useState, useEffect } from 'react';

const FALLBACK_PROJECTS = [
  {
    title: 'Nexus AI Dashboard',
    category: 'SaaS / AI Interface',
    desc: 'A futuristic management platform for agentic AI workflows. Featuring real-time data streaming and complex glassmorphism UI.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200', 
    tags: ['React', 'Three.js', 'Node.js']
  },
  {
    title: 'Lumina Brand Identity',
    category: 'Digital Agency',
    desc: 'Complete digital transformation for a high-end creative studio. Focus on immersive storytelling and micro-animations.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200',
    tags: ['Next.js', 'Framer Motion', 'Tailwind']
  },
  {
    title: 'CryptoVerse Wallet',
    category: 'Web3 / Fintech',
    desc: 'A secure, obsidian-themed crypto wallet with a focus on ease of use and visual security indicators.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1200',
    tags: ['Web3', 'React Native', 'Socket.io']
  }
];

export default function WorksPage() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const IMAGE_BASE_URL = API_URL.replace('/api', '');

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchWorks = async () => {
      try {
        const response = await fetch(`${API_URL}/works`);
        if (response.ok) {
          const data = await response.json();
          if (data.length > 0) setProjects(data);
        }
      } catch (err) {
        console.log('Using local fallback for works');
      }
    };
    fetchWorks();
  }, [API_URL]);

  return (
    <div className="pt-32 pb-24 px-6 md:px-16 relative min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <span className="text-blue-500 text-xs tracking-[0.2em] uppercase font-bold mb-4 block">
            Our Portfolio
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-8">
            Crafting Digital <br />
            <span className="text-zinc-500">Masterpieces</span>
          </h1>
          <p className="text-zinc-400 text-lg font-light max-w-2xl leading-relaxed">
            A showcase of our most recent and impactful projects. Each piece is a blend of strategic thinking, creative design, and cutting-edge development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="group relative">
              <div className="relative bg-white/[0.02] border border-white/10 rounded-3xl overflow-hidden hover:border-blue-500/30 transition-all duration-700">
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={(project.imageUrl || project.image)?.startsWith('/') ? `${IMAGE_BASE_URL}${project.imageUrl || project.image}` : (project.imageUrl || project.image)} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60" />
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-blue-500 text-[10px] uppercase tracking-widest font-bold mb-1 block">
                        {project.category}
                      </span>
                      <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                  
                  <p className="text-zinc-500 text-sm font-light leading-relaxed mb-8">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags && project.tags.map(tag => (
                      <span key={tag} className="text-[9px] uppercase tracking-widest font-bold text-zinc-600 bg-white/5 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Hover Glow */}
              <div className="absolute -inset-1 bg-blue-500/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10 rounded-3xl" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
