import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import andromedaLogo from '../assets/andromeda.png';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const IMAGE_BASE_URL = API_URL.replace('/api', '');

const getImageUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${IMAGE_BASE_URL}${cleanPath}`;
};

export default function DeveloperPage() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState(sessionStorage.getItem('dev_token'));
  const [currentUser, setCurrentUser] = useState(sessionStorage.getItem('dev_user'));
  const [activeTab, setActiveTab] = useState('overview');

  // Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Session persists until explicit logout or browser close

  useEffect(() => {
    if (token) {
      setIsLoggedIn(true);
    }
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();
      if (response.ok) {
        sessionStorage.setItem('dev_token', data.token);
        sessionStorage.setItem('dev_user', data.username);
        setToken(data.token);
        setCurrentUser(data.username);
        setIsLoggedIn(true);
      } else {
        setError(data.message || data.error || 'Login failed');
      }
    } catch (err) {
      setError('Connection refused. Is the API running?');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('dev_token');
    sessionStorage.removeItem('dev_user');
    setToken(null);
    setCurrentUser(null);
    setIsLoggedIn(false);
    navigate('/'); // Exit the panel and go to home
  };

  const onAuthError = () => {
    console.warn('Session expired or unauthorized access detected.');
    handleLogout();
  };

  if (!isLoggedIn) {
    return (
      <div className="pt-32 pb-24 px-6 flex items-center justify-center min-h-screen">
        <div className="max-w-md w-full bg-white/[0.02] border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl group-hover:bg-blue-600/20 transition-all duration-700" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl group-hover:bg-purple-600/20 transition-all duration-700" />

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-2">
              <img src={andromedaLogo} alt="Logo" className="w-12 h-12 object-contain" />
              <h2 className="text-4xl font-bold text-white tracking-tighter">Andro<span className="text-blue-500">meda</span></h2>
            </div>
            <p className="text-zinc-500 mb-10 text-sm font-medium">Secure entry for system architects</p>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-500 ml-1">Identity</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-blue-500/50 focus:bg-white/[0.07] outline-none transition-all duration-300 placeholder:text-zinc-700"
                  placeholder="Username"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-500 ml-1">Access Key</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-blue-500/50 focus:bg-white/[0.07] outline-none transition-all duration-300 placeholder:text-zinc-700"
                  placeholder="••••••••"
                />
              </div>
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3">
                  <p className="text-red-400 text-xs text-center font-medium">{error}</p>
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl transition-all duration-300 shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] transform hover:-translate-y-1 active:scale-[0.98]"
              >
                {loading ? 'Authenticating...' : 'Establish Connection'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-48 pr-6 md:pr-12 lg:pr-24 pl-4 md:pl-6 lg:pl-10 min-h-[110vh] flex gap-6 md:gap-10">
      {/* Sleek Vertical Sidebar (Shrunk and Moved Left) */}
      <aside className="hidden md:flex flex-col items-center py-5 px-2 bg-white/5 border border-white/10 rounded-[1.5rem] backdrop-blur-xl h-fit sticky top-32 z-[1000]">
        <div className="flex flex-col gap-3">
          {[
            { id: 'overview', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /> },
            { id: 'programmers', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /> },
            { id: 'works', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /> },
            { id: 'pricing', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /> },
            { id: 'tags', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /> }
          ].filter(tab => tab).concat(currentUser === 'devlooper' ? [{ id: 'users', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /> }] : []).map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-300 group relative ${
                activeTab === tab.id
                  ? 'bg-white text-black shadow-[0_5px_15px_rgba(255,255,255,0.15)]'
                  : 'text-zinc-600 hover:bg-white/10 hover:text-zinc-300'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {tab.icon}
              </svg>
              {/* Tooltip */}
              <span className="absolute left-[calc(100%+1rem)] px-3 py-1.5 bg-white/10 backdrop-blur-xl border border-white/20 text-white text-[9px] font-black uppercase tracking-widest rounded-xl opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-2xl z-[100]">
                {tab.id}
              </span>
            </button>
          ))}
        </div>
        
        <div className="mt-auto pt-5 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-10 h-10 flex items-center justify-center rounded-xl text-zinc-500 hover:bg-red-500/10 hover:text-red-500 transition-all duration-300 group relative"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            {/* Tooltip */}
            <span className="absolute left-[calc(100%+1rem)] px-3 py-1.5 bg-red-500/10 backdrop-blur-xl border border-red-500/20 text-red-500 text-[9px] font-black uppercase tracking-widest rounded-xl opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-2xl z-[100]">
              Terminate Session
            </span>
          </button>
        </div>
      </aside>

      <div className="flex-1 max-w-[1600px] mx-auto">
        <div className="w-full">
          <div className="bg-white/[0.02] border border-white/10 rounded-[3rem] p-8 md:p-12 min-h-[600px] backdrop-blur-3xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none" />

            <div className="relative z-10 h-full">
              {activeTab === 'overview' && <DashboardOverview onAuthError={onAuthError} token={token} currentUser={currentUser} />}
              {activeTab === 'programmers' && <ProgrammerManager token={token} onAuthError={onAuthError} />}
              {activeTab === 'works' && <WorkManager token={token} onAuthError={onAuthError} />}
              {activeTab === 'pricing' && <PricingManager token={token} onAuthError={onAuthError} />}
              {activeTab === 'tags' && <TagManager token={token} onAuthError={onAuthError} />}
              {activeTab === 'users' && currentUser === 'devlooper' && <UserManager token={token} onAuthError={onAuthError} />}
            </div>
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="md:hidden fixed bottom-6 left-6 right-6 z-[90] bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-2 flex justify-around items-center">
          {[
            { id: 'overview', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /> },
            { id: 'programmers', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /> },
            { id: 'works', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /> },
            { id: 'pricing', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /> },
            { id: 'tags', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /> }
          ].filter(tab => tab).concat(currentUser === 'devlooper' ? [{ id: 'users', icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /> }] : []).map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center gap-1 py-3 px-2 rounded-2xl transition-all duration-300 ${activeTab === tab.id ? 'bg-white text-black' : 'text-zinc-500'}`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {tab.icon}
              </svg>
              <span className="text-[8px] font-black uppercase tracking-widest">{tab.id}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function DashboardOverview({ onAuthError, token, currentUser }) {
  const [stats, setStats] = useState({ programmers: 0, works: 0, pricing: 0, tags: 0, users: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const headers = { 'Authorization': `Bearer ${token}` };
        const [resP, resW, resPr, resT, resU] = await Promise.all([
          fetch(`${API_URL}/team`, { headers }),
          fetch(`${API_URL}/works`, { headers }),
          fetch(`${API_URL}/plans`, { headers }),
          fetch(`${API_URL}/tags`, { headers }),
          currentUser === 'devlooper' ? fetch(`${API_URL}/users`, { headers }) : Promise.resolve({ ok: true, json: () => [] })
        ]);

        if (resP.status === 401 || resW.status === 401 || resPr.status === 401 || resT.status === 401 || resU.status === 401) {
          onAuthError();
          return;
        }

        const [p, w, pr, t, u] = await Promise.all([resP.json(), resW.json(), resPr.json(), resT.json(), resU.json()]);
        setStats({ programmers: p.length, works: w.length, pricing: pr.length, tags: t.length, users: u.length });
      } catch (err) {
        console.error('Stats fetch failed');
      }
    };
    if (token) fetchStats();
  }, [token]);

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Platform Overview</h2>
        <p className="text-zinc-500 text-sm">Real-time statistics across all data modules</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Programmers', value: stats.programmers, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Total Works', value: stats.works, color: 'text-purple-500', bg: 'bg-purple-500/10' },
          { label: 'Pricing Plans', value: stats.pricing, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Knowledge Tags', value: stats.tags, color: 'text-amber-500', bg: 'bg-amber-500/10' },
          currentUser === 'devlooper' ? { label: 'Administrators', value: stats.users, color: 'text-blue-400', bg: 'bg-blue-400/10' } : null
        ].filter(Boolean).map(stat => (
          <div key={stat.label} className="p-8 bg-white/5 border border-white/5 rounded-[2rem] hover:border-white/10 transition-all duration-300">
            <span className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-600 block mb-6">{stat.label}</span>
            <div className="flex items-end gap-2">
              <span className={`text-5xl font-black ${stat.color} leading-none`}>{stat.value}</span>
              <span className="text-zinc-800 font-bold mb-1">Active</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-10 bg-gradient-to-br from-blue-600/10 to-transparent border border-blue-500/20 rounded-[3rem]">
        <h3 className="text-xl font-bold text-white mb-4">Quick Insights</h3>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">
          The system is currently operating at optimal performance. No alerts pending. 
          Use the navigation on the left to manage specific aspects of your digital ecosystem.
        </p>
      </div>
    </div>
  );
}

function ProgrammerManager({ token, onAuthError }) {
  const [programmers, setProgrammers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    fetchProgrammers();
  }, []);

  const fetchProgrammers = async () => {
    try {
      const response = await fetch(`${API_URL}/team`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      const data = await response.json();
      setProgrammers(data);
    } catch (err) {
      console.error('Failed to fetch programmers');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('This action is irreversible. Continue?')) return;
    try {
      const response = await fetch(`${API_URL}/team/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      fetchProgrammers();
    } catch (err) {
      alert('Delete failed');
    }
  };

  if (loading) return <div className="text-zinc-600 text-xs font-black animate-pulse">SYNCHRONIZING PROGRAMMERS...</div>;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Programmers</h2>
          <p className="text-zinc-600 text-xs font-medium uppercase tracking-widest mt-1">Personnel Directory</p>
        </div>
        <button
          onClick={() => setEditing({ name: '', image: '', description: '', instagramLink: '', linkedinLink: '', websiteLink: '', works: [] })}
          className="bg-zinc-100 hover:bg-white text-black text-[10px] font-black tracking-widest uppercase px-8 py-3 rounded-2xl transition-all hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] transform active:scale-95"
        >
          Insert New
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {programmers.map(p => (
          <div key={p._id} className="group flex items-center justify-between p-6 bg-white/[0.03] border border-white/5 rounded-3xl hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300">
            <div className="flex items-center gap-6">
              <div className="relative">
                <img src={getImageUrl(p.image)} alt="" className="w-16 h-16 rounded-2xl object-cover border border-white/10 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-black rounded-full" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg leading-tight">{p.name}</h4>
                <p className="text-blue-500 text-[10px] uppercase font-black tracking-widest mt-1">Architect</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setViewing(p)} 
                className="w-10 h-10 flex items-center justify-center bg-blue-600/10 text-blue-500 hover:bg-blue-600 hover:text-white rounded-xl transition-all"
                title="View Details"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              </button>
              <button 
                onClick={() => setEditing(p)} 
                className="w-10 h-10 flex items-center justify-center bg-zinc-600/10 text-zinc-500 hover:bg-zinc-600 hover:text-white rounded-xl transition-all"
                title="Modify Record"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              </button>
              <button 
                onClick={() => handleDelete(p._id)} 
                className="w-10 h-10 flex items-center justify-center bg-red-600/10 text-red-500/50 hover:bg-red-600 hover:text-white rounded-xl transition-all"
                title="Delete Record"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {viewing && (
        <Modal onClose={() => setViewing(null)}>
          <ProgrammerForm 
            programmer={viewing} 
            token={token} 
            onSuccess={() => setViewing(null)} 
            onCancel={() => setViewing(null)}
            onAuthError={onAuthError}
            readOnly={true}
          />
        </Modal>
      )}

      {editing && (
        <Modal onClose={() => setEditing(null)}>
          <ProgrammerForm 
            programmer={editing} 
            token={token} 
            onSuccess={() => { setEditing(null); fetchProgrammers(); }} 
            onCancel={() => setEditing(null)}
            onAuthError={onAuthError}
          />
        </Modal>
      )}
    </div>
  );
}

function WorkManager({ token, onAuthError }) {
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [pricingPlans, setPricingPlans] = useState([]);

  useEffect(() => {
    fetchWorks();
    fetchPricing();
  }, []);

  const fetchWorks = async () => {
    try {
      const response = await fetch(`${API_URL}/works`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      const data = await response.json();
      setWorks(data);
    } catch (err) {
      console.error('Failed to fetch works');
    } finally {
      setLoading(false);
    }
  };

  const fetchPricing = async () => {
    try {
      const response = await fetch(`${API_URL}/plans`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setPricingPlans(data);
      }
    } catch (err) {}
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this work record?')) return;
    try {
      const response = await fetch(`${API_URL}/works/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      fetchWorks();
    } catch (err) {
      alert('Delete failed');
    }
  };

  if (loading) return <div className="text-zinc-600 text-xs font-black animate-pulse text-center mt-20">FETCHING PORTFOLIO...</div>;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Portfolio</h2>
          <p className="text-zinc-600 text-xs font-medium uppercase tracking-widest mt-1">Project Management</p>
        </div>
        <button
          onClick={() => setEditing({ title: '', iframeLink: '', imageUrl: '', description: '', planTitleId: '', tags: [] })}
          className="bg-zinc-100 hover:bg-white text-black text-[10px] font-black tracking-widest uppercase px-8 py-3 rounded-2xl transition-all active:scale-95"
        >
          Create New
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {works.map(work => (
          <div key={work._id} className="group p-6 bg-white/[0.03] border border-white/5 rounded-3xl hover:border-blue-500/30 transition-all duration-500">
            <div className="flex gap-5">
              <div className="w-24 h-24 bg-white/5 rounded-2xl flex items-center justify-center overflow-hidden border border-white/10">
                {work.imageUrl ? (
                  <img src={getImageUrl(work.imageUrl)} alt={work.title} className="w-full h-full object-cover" />
                ) : (
                  <span className="font-black text-[10px] text-zinc-700">PREVIEW</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-blue-500 text-[9px] font-black tracking-[0.2em] uppercase">PROJECT</span>
                <h4 className="text-white font-bold text-lg truncate mt-1">{work.title}</h4>
                <div className="flex gap-2 mt-6">
                  <button 
                    onClick={() => setViewing(work)} 
                    className="w-8 h-8 flex items-center justify-center bg-blue-600/10 text-blue-500 hover:bg-blue-600 hover:text-white rounded-lg transition-all"
                    title="View Work"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  </button>
                  <button 
                    onClick={() => setEditing(work)} 
                    className="w-8 h-8 flex items-center justify-center bg-zinc-600/10 text-zinc-500 hover:bg-zinc-600 hover:text-white rounded-lg transition-all"
                    title="Edit Work"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  </button>
                  <button 
                    onClick={() => handleDelete(work._id)} 
                    className="w-8 h-8 flex items-center justify-center bg-red-600/10 text-red-500/50 hover:bg-red-600 hover:text-white rounded-lg transition-all"
                    title="Delete Work"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {viewing && (
        <Modal onClose={() => setViewing(null)}>
          <WorkForm 
            work={viewing} 
            token={token} 
            pricingPlans={pricingPlans} 
            onSuccess={() => setViewing(null)} 
            onCancel={() => setViewing(null)} 
            onAuthError={onAuthError} 
            readOnly={true}
          />
        </Modal>
      )}

      {editing && (
        <Modal onClose={() => setEditing(null)}>
          <WorkForm work={editing} token={token} pricingPlans={pricingPlans} onSuccess={() => { setEditing(null); fetchWorks(); }} onCancel={() => setEditing(null)} onAuthError={onAuthError} />
        </Modal>
      )}
    </div>
  );
}

function PricingManager({ token, onAuthError }) {
  const [pricing, setPricing] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    fetchPricing();
  }, []);

  const fetchPricing = async () => {
    try {
      const response = await fetch(`${API_URL}/plans`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      const data = await response.json();
      setPricing(data);
    } catch (err) {
      console.error('Failed to fetch pricing');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this plan?')) return;
    try {
      const response = await fetch(`${API_URL}/plans/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      fetchPricing();
    } catch (err) {
      alert('Delete failed');
    }
  };

  if (loading) return <div className="text-zinc-600 text-xs font-black animate-pulse text-center mt-20">OPTIMIZING PLANS...</div>;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Pricing Model</h2>
          <p className="text-zinc-600 text-xs font-medium uppercase tracking-widest mt-1">Tier Configuration</p>
        </div>
        <button
          onClick={() => setEditing({ title: '', actualPrice: 0, offerPrice: 0, offPercentage: 0, showOffTag: false, specialOfferTagline: '', coveragePoints: [], description: '', note: '' })}
          className="bg-zinc-100 hover:bg-white text-black text-[10px] font-black tracking-widest uppercase px-8 py-3 rounded-2xl transition-all"
        >
          Add Tier
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {pricing.map(item => (
          <div key={item._id} className="flex items-center justify-between p-8 bg-white/[0.03] border border-white/5 rounded-[2.5rem] hover:bg-white/[0.05] transition-all duration-300">
            <div>
              <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
              <p className="text-emerald-500 font-bold tracking-tight">${item.offerPrice}</p>
            </div>
            <div className="flex gap-2 items-center">
              <button 
                onClick={() => setViewing(item)} 
                className="w-10 h-10 flex items-center justify-center bg-blue-600/10 text-blue-500 hover:bg-blue-600 hover:text-white rounded-xl transition-all"
                title="View Tier Details"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              </button>
              <button 
                onClick={() => setEditing(item)} 
                className="w-10 h-10 flex items-center justify-center bg-zinc-600/10 text-zinc-500 hover:bg-zinc-600 hover:text-white rounded-xl transition-all"
                title="Configure Tier"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              </button>
              <button 
                onClick={() => handleDelete(item._id)} 
                className="w-10 h-10 flex items-center justify-center bg-red-600/10 text-red-500/50 hover:bg-red-600 hover:text-white rounded-xl transition-all"
                title="Remove Tier"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {viewing && (
        <Modal onClose={() => setViewing(null)}>
          <PricingForm pricing={viewing} token={token} onSuccess={() => setViewing(null)} onCancel={() => setViewing(null)} onAuthError={onAuthError} readOnly={true} />
        </Modal>
      )}

      {editing && (
        <Modal onClose={() => setEditing(null)}>
          <PricingForm pricing={editing} token={token} onSuccess={() => { setEditing(null); fetchPricing(); }} onCancel={() => setEditing(null)} onAuthError={onAuthError} />
        </Modal>
      )}
    </div>
  );
}

function Modal({ children, onClose }) {
  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 md:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-[#0a0a0a] border border-white/10 w-full max-w-5xl rounded-[3rem] p-8 md:p-14 relative shadow-[0_0_100px_rgba(37,99,235,0.1)] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
        <button 
          onClick={onClose} 
          className="absolute top-8 right-8 text-zinc-600 hover:text-white w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transition-all hover:rotate-90"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <div className="max-h-[70vh] overflow-y-auto pr-4 scrollbar-hide">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}

function ProgrammerForm({ programmer, token, onSuccess, onCancel, onAuthError, readOnly = false }) {
  const [formData, setFormData] = useState({
    ...programmer,
    instagram: programmer.instagram || '',
    linkedin: programmer.linkedin || '',
    others: programmer.others || '',
    isVisible: programmer.isVisible !== undefined ? programmer.isVisible : true,
    role: programmer.role || ''
  });
  const [saving, setSaving] = useState(false);
  const [allTags, setAllTags] = useState([]);
  const [filteredTags, setFilteredTags] = useState([]);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await fetch(`${API_URL}/tags`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setAllTags(data);
          // Filter tags that end with 'tech' in their slug (case-insensitive)
          setFilteredTags(data.filter(tag => tag.slug?.toLowerCase().endsWith('tech')));
        }
      } catch (err) {
        console.error('Failed to fetch tags');
      }
    };
    fetchTags();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const method = programmer._id ? 'PUT' : 'POST';
    const url = programmer._id ? `${API_URL}/team/${programmer._id}` : `${API_URL}/team`;

    const formDataToSend = new FormData();
    
    Object.keys(formData).forEach(key => {
      if (['instagramLink', 'linkedinLink', 'websiteLink', 'socialLinks'].includes(key)) return;

      const value = formData[key];
      if (key === 'role') {
        formDataToSend.append(key, value || '');
      } else if (Array.isArray(value)) {
        formDataToSend.append(key, JSON.stringify(value));
      } else if (typeof value === 'boolean') {
        formDataToSend.append(key, value);
      } else {
        formDataToSend.append(key, value || '');
      }
    });

    if (e.target.imageFile.files[0]) {
      formDataToSend.append('image', e.target.imageFile.files[0]);
    }

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      if (response.ok) onSuccess();
      else {
        const err = await response.json();
        alert(`Failed to save: ${err.message || err.error}`);
      }
    } catch (err) {
      alert('Save failed - API Connection Lost');
    } finally {
      setSaving(false);
    }
  };

  // Removed dedicated work/role array management functions to support single comma-separated input

  const handleTagToggle = (tagId) => {
    const currentTags = Array.isArray(formData.tags) 
      ? formData.tags.map(t => typeof t === 'object' ? t._id : t)
      : [];
    
    const newTags = currentTags.includes(tagId)
      ? currentTags.filter(id => id !== tagId)
      : [...currentTags, tagId];
    
    if (readOnly) return;
    setFormData({ ...formData, tags: newTags });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <h3 className="text-4xl font-black text-white mb-2">{programmer._id ? 'Update' : 'Register'} Programmer</h3>
        <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.2em]">Personnel Record Adjustment</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="space-y-2">
          <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-blue-500">Full Identity</label>
          <input
            type="text" value={formData.name || ''}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            readOnly={readOnly}
            className={`w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/50 transition-all font-medium ${readOnly ? 'cursor-default opacity-80' : ''}`}
            placeholder="John Doe"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-blue-500">Avatar Image</label>
          <input
            type="file" name="imageFile"
            disabled={readOnly}
            className={`w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/50 transition-all font-medium ${readOnly ? 'cursor-default opacity-50' : ''}`}
            accept="image/*"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-blue-500">Other Links</label>
          <input type="text" placeholder="Website URL" value={formData.others || ''} onChange={e => setFormData({...formData, others: e.target.value})} className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/50 transition-all font-medium" />
        </div>
        <div className="space-y-2 flex flex-col justify-end pb-1">
          <div 
            onClick={() => !readOnly && setFormData({ ...formData, isVisible: !formData.isVisible })}
            className={`flex items-center gap-3 p-4 rounded-2xl border transition-all cursor-pointer ${formData.isVisible ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-red-500/10 border-red-500/30'} ${readOnly ? 'opacity-50 cursor-default' : ''}`}
          >
            <div className={`w-4 h-4 rounded-full border-2 transition-all flex items-center justify-center ${formData.isVisible ? 'bg-emerald-500 border-white' : 'bg-transparent border-red-500'}`}>
              {formData.isVisible && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest ${formData.isVisible ? 'text-emerald-500' : 'text-red-500'}`}>
              {formData.isVisible ? 'Visible on Website' : 'Hidden from Website'}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-blue-500">Professional Summary</label>
          <textarea
            value={formData.description || ''}
            onChange={e => setFormData({ ...formData, description: e.target.value })}
            className="w-full bg-white/5 border border-white/5 rounded-3xl px-6 py-5 text-white outline-none focus:border-blue-500/50 transition-all font-medium h-[180px] resize-none"
            placeholder="Detailed history and primary focus..."
            required
          />
        </div>
        <div className="space-y-5">
           <div className="space-y-2">
              <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-pink-500">Instagram Handle</label>
              <input type="text" placeholder="@username" value={formData.instagram || ''} onChange={e => setFormData({...formData, instagram: e.target.value})} className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-pink-500/30 transition-all font-medium" />
           </div>
           <div className="space-y-2">
              <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-blue-400">LinkedIn Profile</label>
              <input type="text" placeholder="Profile URL" value={formData.linkedin || ''} onChange={e => setFormData({...formData, linkedin: e.target.value})} className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-400/30 transition-all font-medium" />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-emerald-500">Role</label>
          <div className="relative group/role">
            <input
              type="text"
              readOnly={readOnly}
              value={formData.role || ''}
              onChange={e => {
                if (readOnly) return;
                setFormData({ ...formData, role: e.target.value });
              }}
              className={`w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-5 text-white outline-none focus:border-emerald-500/30 transition-all font-medium tracking-wide placeholder:text-zinc-800 ${readOnly ? 'cursor-default opacity-80' : ''}`}
              placeholder="e.g. Lead Architect, Full Stack"
            />
          </div>
          <div className="flex justify-between items-center px-1">
            <p className="text-zinc-600 text-[9px] font-medium italic">Separate multiple roles with commas for internal indexing.</p>
            <span className="text-[8px] font-black uppercase tracking-tighter text-zinc-800">Dynamic Array Output</span>
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-amber-500">Technological Specializations</label>
          <div className="flex flex-wrap gap-2 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
            {filteredTags.map(tag => {
              const currentTags = Array.isArray(formData.tags) 
                ? formData.tags.map(t => typeof t === 'object' ? t._id : t)
                : [];
              const isSelected = currentTags.includes(tag._id);
              
              return (
                <button
                  key={tag._id}
                  type="button"
                  onClick={() => handleTagToggle(tag._id)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                    isSelected 
                      ? 'bg-blue-500/10 text-blue-500 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]' 
                      : 'bg-white/5 text-zinc-500 border-white/5 hover:border-blue-500/30'
                  }`}
                >
                  {tag.name}
                </button>
              );
            })}
            {filteredTags.length === 0 && <p className="text-zinc-700 text-[10px] font-bold uppercase tracking-widest">No tech tags available</p>}
          </div>
          <p className="text-zinc-600 text-[9px] font-medium leading-relaxed italic">Only tags ending with "tech" are available for specialized classification.</p>
        </div>
      </div>

      {!readOnly && (
        <div className="flex gap-4 pt-4">
          <button type="button" onClick={onCancel} className="flex-1 px-8 py-4 bg-white/5 text-zinc-500 font-black text-[10px] uppercase tracking-widest rounded-2xl hover:text-white transition-all">Abort</button>
          <button type="submit" disabled={saving} className="flex-[2] bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-black text-[10px] uppercase tracking-widest py-4 rounded-2xl transition-all shadow-[0_15px_30px_rgba(37,99,235,0.2)]">
            {saving ? 'Processing...' : 'Commit Changes'}
          </button>
        </div>
      )}
    </form>
  );
}

function WorkForm({ work, token, pricingPlans, onSuccess, onCancel, onAuthError, readOnly = false }) {
  const [formData, setFormData] = useState(work);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const method = work._id ? 'PUT' : 'POST';
    const url = work._id ? `${API_URL}/works/${work._id}` : `${API_URL}/works`;

    const formDataToSend = new FormData();
    Object.keys(formData).forEach(key => {
      if (key === 'tags' && Array.isArray(formData[key])) {
        formDataToSend.append(key, JSON.stringify(formData[key]));
      } else {
        formDataToSend.append(key, formData[key]);
      }
    });

    if (e.target.workImageFile && e.target.workImageFile.files[0]) {
      formDataToSend.append('image', e.target.workImageFile.files[0]);
    }

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Authorization': `Bearer ${token}` },
        body: formDataToSend
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      if (response.ok) onSuccess();
      else {
        const err = await response.json();
        alert(`Failed: ${err.message || err.error}`);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-3xl font-bold text-white mb-6 underline decoration-blue-500 decoration-4 underline-offset-8">{work._id ? 'Update' : 'Catalog'} Work</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-zinc-600 ml-1 uppercase tracking-widest">Project Title</label>
          <input type="text" value={formData.title || ''} placeholder="Masterpiece Name" onChange={e => setFormData({ ...formData, title: e.target.value })} readOnly={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/30 transition-all ${readOnly ? 'opacity-80' : ''}`} required />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-zinc-600 ml-1 uppercase tracking-widest">Interactive Iframe URL</label>
          <input type="text" value={formData.iframeLink || ''} placeholder="https://..." onChange={e => setFormData({ ...formData, iframeLink: e.target.value })} readOnly={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/30 transition-all ${readOnly ? 'opacity-80' : ''}`} required />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-zinc-600 ml-1 uppercase tracking-widest">Associated Tier</label>
          <select value={formData.planTitleId || ''} onChange={e => setFormData({...formData, planTitleId: e.target.value})} disabled={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white appearance-none outline-none focus:border-blue-500/30 transition-all ${readOnly ? 'opacity-50' : ''}`} required>
            <option value="" disabled className="bg-black">Select Pricing Plan</option>
            {pricingPlans.map(p => <option key={p._id} value={p._id} className="bg-black">{p.title}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-zinc-600 ml-1 uppercase tracking-widest">Project Image Upload</label>
          <input type="file" name="workImageFile" disabled={readOnly} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/30 transition-all disabled:opacity-50" accept="image/*" />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-zinc-600 ml-1 uppercase tracking-widest">Image URL (Manual)</label>
          <input type="text" value={formData.imageUrl || ''} placeholder="https://..." onChange={e => setFormData({ ...formData, imageUrl: e.target.value })} readOnly={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/30 transition-all ${readOnly ? 'opacity-80' : ''}`} />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-[10px] font-black text-zinc-600 ml-1 uppercase tracking-widest">Metadata Tags (Comma Separated)</label>
        <input 
          type="text" 
          value={formData.tags ? formData.tags.join(',') : ''} 
          placeholder="UI Design, Backend, API..." 
          onChange={e => setFormData({ ...formData, tags: e.target.value.split(',').map(t => t.trim()).filter(t => t !== '') })} 
          readOnly={readOnly}
          className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/30 transition-all font-medium ${readOnly ? 'opacity-80' : ''}`} 
        />
      </div>
      <div className="space-y-2">
        <label className="text-[10px] font-black text-zinc-600 ml-1 uppercase tracking-widest">Technical Overview & Impact</label>
        <textarea value={formData.description || ''} placeholder="Describe the architectural brilliance..." onChange={e => setFormData({ ...formData, description: e.target.value })} readOnly={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-[2rem] px-6 py-5 text-white h-48 resize-none outline-none focus:border-blue-500/30 transition-all ${readOnly ? 'opacity-80 font-mono text-[11px]' : ''}`} required />
      </div>
      {!readOnly && (
        <div className="flex gap-4 pt-4">
          <button type="button" onClick={onCancel} className="flex-1 text-zinc-500 font-bold uppercase text-[10px]">Cancel</button>
          <button type="submit" disabled={saving} className="flex-[3] bg-blue-600 py-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest text-white shadow-lg shadow-blue-500/20">{saving ? 'Syncing...' : 'Deploy Update'}</button>
        </div>
      )}
    </form>
  );
}

function PricingForm({ pricing, token, onSuccess, onCancel, onAuthError, readOnly = false }) {
  const [formData, setFormData] = useState(pricing);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const method = pricing._id ? 'PUT' : 'POST';
    const url = pricing._id ? `${API_URL}/plans/${pricing._id}` : `${API_URL}/plans`;

    const payload = {
      ...formData,
      actualPrice: Number(formData.actualPrice),
      offerPrice: Number(formData.offerPrice),
      offPercentage: Number(formData.offPercentage)
    };

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(payload)
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      if (response.ok) onSuccess();
      else {
        const err = await response.json();
        alert(`Failed: ${err.message || err.error}`);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-3xl font-bold text-white mb-6">Tier Architecture</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-zinc-600 ml-1 uppercase tracking-widest">Tier Architecture Title</label>
          <input type="text" value={formData.title || ''} placeholder="Plan Title" onChange={e => setFormData({ ...formData, title: e.target.value })} readOnly={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/30 transition-all ${readOnly ? 'opacity-80' : ''}`} required />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-zinc-500 line-through">Actual Market Value</label>
          <input type="number" value={formData.actualPrice || ''} placeholder="Price before cut" onChange={e => setFormData({ ...formData, actualPrice: e.target.value })} readOnly={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-red-500/20 transition-all ${readOnly ? 'opacity-80' : ''}`} required />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-emerald-500">Optimized Offer Price</label>
          <input type="number" value={formData.offerPrice || ''} placeholder="Current Offer" onChange={e => setFormData({ ...formData, offerPrice: e.target.value })} readOnly={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-emerald-500/30 transition-all ${readOnly ? 'opacity-80' : ''}`} required />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-end">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-zinc-600 ml-1 uppercase tracking-widest">Percentage Deduction</label>
          <input type="number" value={formData.offPercentage || ''} placeholder="% Off" onChange={e => setFormData({ ...formData, offPercentage: e.target.value })} readOnly={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/30 transition-all ${readOnly ? 'opacity-80' : ''}`} required />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-zinc-600 ml-1 uppercase tracking-widest">Special Offer Tagline</label>
          <input type="text" value={formData.specialOfferTagline || ''} placeholder="Limited time deal..." onChange={e => setFormData({ ...formData, specialOfferTagline: e.target.value })} readOnly={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/30 transition-all ${readOnly ? 'opacity-80' : ''}`} />
        </div>
        <div className="pb-4">
          <label className={`flex items-center gap-3 text-zinc-500 text-xs font-bold uppercase group ${readOnly ? 'cursor-default' : 'cursor-pointer'}`}>
            <input type="checkbox" checked={formData.showOffTag} onChange={e => setFormData({...formData, showOffTag: e.target.checked})} disabled={readOnly} className="w-6 h-6 rounded-lg accent-blue-600 transition-all disabled:opacity-50" />
            <span className="group-hover:text-white transition-colors">Show Dynamic Discount Badge</span>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-zinc-600 ml-1 uppercase tracking-widest">Tier Specification Description</label>
          <textarea value={formData.description || ''} placeholder="Define what makes this tier unique..." onChange={e => setFormData({ ...formData, description: e.target.value })} readOnly={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-[2rem] px-6 py-5 text-white h-40 resize-none outline-none focus:border-blue-500/30 transition-all ${readOnly ? 'opacity-80' : ''}`} required />
        </div>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-600 ml-1 uppercase tracking-widest">Operational Coverage (Comma Separated)</label>
            <input type="text" value={formData.coveragePoints ? formData.coveragePoints.join(',') : ''} onChange={e => setFormData({...formData, coveragePoints: e.target.value.split(',')})} readOnly={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/30 transition-all ${readOnly ? 'opacity-80' : ''}`} placeholder="API Support, UI Kit, 24/7 Monitoring..." />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-zinc-700">Administrative Note</label>
            <input type="text" value={formData.note || ''} placeholder="Internal reference or footer note" onChange={e => setFormData({ ...formData, note: e.target.value })} readOnly={readOnly} className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-white/20 transition-all ${readOnly ? 'opacity-80' : ''}`} />
          </div>
        </div>
      </div>

      {!readOnly && (
        <div className="flex gap-4 pt-4">
          <button type="button" onClick={onCancel} className="flex-1 text-zinc-500 font-bold uppercase text-[10px]">Decline</button>
          <button type="submit" disabled={saving} className="flex-[3] bg-emerald-600/20 text-emerald-500 border border-emerald-500/30 py-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:bg-emerald-600 hover:text-white transition-all">{saving ? 'Processing...' : 'Authorize Tier'}</button>
        </div>
      )}
    </form>
  );
}

function TagManager({ token, onAuthError }) {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    try {
      const response = await fetch(`${API_URL}/tags`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      const data = await response.json();
      setTags(data);
    } catch (err) {
      console.error('Failed to fetch tags');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this tag?')) return;
    try {
      const response = await fetch(`${API_URL}/tags/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      fetchTags();
    } catch (err) {
      alert('Delete failed');
    }
  };

  if (loading) return <div className="text-zinc-600 text-xs font-black animate-pulse text-center mt-20">INDEXING TAGS...</div>;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Knowledge Tags</h2>
          <p className="text-zinc-600 text-xs font-medium uppercase tracking-widest mt-1">Classification System</p>
        </div>
        <button
          onClick={() => setEditing({ name: '', slug: '' })}
          className="bg-zinc-100 hover:bg-white text-black text-[10px] font-black tracking-widest uppercase px-8 py-3 rounded-2xl transition-all"
        >
          Insert New Tag
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tags.map(tag => (
          <div key={tag._id} className="group p-6 bg-white/[0.03] border border-white/5 rounded-3xl hover:border-amber-500/30 transition-all duration-500">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-amber-500 text-[9px] font-black tracking-[0.2em] uppercase">TAG</span>
                <h4 className="text-white font-bold text-lg mt-1">{tag.name}</h4>
                <p className="text-zinc-600 text-[10px] font-mono mt-1">/{tag.slug}</p>
              </div>
              <div className="flex gap-2 opacity-100 transition-opacity">
                <button 
                  onClick={() => setViewing(tag)} 
                  className="w-8 h-8 flex items-center justify-center bg-blue-600/10 text-blue-500 hover:bg-blue-600 hover:text-white rounded-lg transition-all"
                  title="View Tag"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                </button>
                <button 
                  onClick={() => setEditing(tag)} 
                  className="w-8 h-8 flex items-center justify-center bg-zinc-600/10 text-zinc-500 hover:bg-zinc-600 hover:text-white rounded-lg transition-all"
                  title="Edit Tag"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                </button>
                <button 
                  onClick={() => handleDelete(tag._id)} 
                  className="w-8 h-8 flex items-center justify-center bg-red-600/10 text-red-500/50 hover:bg-red-600 hover:text-white rounded-lg transition-all"
                  title="Delete Tag"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {viewing && (
        <Modal onClose={() => setViewing(null)}>
          <TagForm tag={viewing} token={token} onSuccess={() => setViewing(null)} onCancel={() => setViewing(null)} onAuthError={onAuthError} readOnly={true} />
        </Modal>
      )}

      {editing && (
        <Modal onClose={() => setEditing(null)}>
          <TagForm tag={editing} token={token} onSuccess={() => { setEditing(null); fetchTags(); }} onCancel={() => setEditing(null)} onAuthError={onAuthError} />
        </Modal>
      )}
    </div>
  );
}

function TagForm({ tag, token, onSuccess, onCancel, onAuthError, readOnly = false }) {
  const [formData, setFormData] = useState(tag);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const method = tag._id ? 'PUT' : 'POST';
    const url = tag._id ? `${API_URL}/tags/${tag._id}` : `${API_URL}/tags`;

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(formData)
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      if (response.ok) onSuccess();
      else {
        let errorMessage = 'Unknown error';
        try {
          const err = await response.json();
          errorMessage = err.message || err.error || errorMessage;
        } catch (e) {
          errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        }
        alert(`Failed: ${errorMessage}`);
      }
    } catch (err) {
      alert(`Network error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <h3 className="text-4xl font-black text-white mb-2">{tag._id ? 'Update' : 'Generate'} Tag</h3>
        <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.2em]">Metadata Definition</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-amber-500">Tag Display Name</label>
          <input 
            type="text" value={formData.name || ''} 
            placeholder="e.g. React.js" 
            readOnly={readOnly}
            onChange={e => {
               if (readOnly) return;
               const name = e.target.value;
               const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
               setFormData({ ...formData, name, slug: tag._id ? formData.slug : slug });
            }} 
            className={`w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-amber-500/30 transition-all font-medium ${readOnly ? 'opacity-80' : ''}`} 
            required 
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-zinc-500">Identifier Slug</label>
          <input 
            type="text" value={formData.slug || ''} 
            placeholder="react-js" 
            readOnly={readOnly}
            onChange={e => {
              if (readOnly) return;
              setFormData({ ...formData, slug: e.target.value });
            }} 
            className={`w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-zinc-400 outline-none focus:border-white/20 transition-all font-mono ${readOnly ? 'opacity-50' : ''}`} 
            required 
          />
        </div>
      </div>

      {!readOnly && (
        <div className="flex gap-4 pt-4">
          <button type="button" onClick={onCancel} className="flex-1 px-8 py-4 bg-white/5 text-zinc-500 font-black text-[10px] uppercase tracking-widest rounded-2xl hover:text-white transition-all">Abort</button>
          <button type="submit" disabled={saving} className="flex-[2] bg-amber-600/20 text-amber-500 border border-amber-500/30 hover:bg-amber-600 hover:text-white font-black text-[10px] uppercase tracking-widest py-4 rounded-2xl transition-all shadow-[0_15px_30px_rgba(245,158,11,0.1)]">
            {saving ? 'Processing...' : 'Commit Tag'}
          </button>
        </div>
      )}
    </form>
  );
}

function UserManager({ token, onAuthError }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_URL}/users`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      console.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this administrative user?')) return;
    try {
      const response = await fetch(`${API_URL}/users/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      if (response.ok) fetchUsers();
      else {
        const err = await response.json();
        alert(err.error || 'Delete failed');
      }
    } catch (err) {
      alert('Network error');
    }
  };

  if (loading) return <div className="text-zinc-600 text-xs font-black animate-pulse text-center mt-20">CONNECTING TO IDENTITY SERVER...</div>;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Identity Management</h2>
          <p className="text-zinc-600 text-xs font-medium uppercase tracking-widest mt-1">Authorized Personnel</p>
        </div>
        <button
          onClick={() => setEditing({ username: '', password: '' })}
          className="bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black tracking-widest uppercase px-8 py-3 rounded-2xl transition-all shadow-lg shadow-blue-500/20"
        >
          Provision User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {users.map(u => (
          <div key={u._id} className="group flex items-center justify-between p-6 bg-white/[0.03] border border-white/5 rounded-3xl hover:bg-white/[0.05] transition-all duration-300">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:border-blue-500/50 transition-colors">
                <svg className="w-6 h-6 text-zinc-500 group-hover:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-bold">{u.username}</h4>
                <p className="text-zinc-600 text-[10px] uppercase font-black tracking-widest mt-0.5">
                  Joined {new Date(u.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            {u.username !== 'devlooper' && (
              <button 
                onClick={() => handleDelete(u._id)}
                className="opacity-0 group-hover:opacity-100 px-4 py-2 bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white text-[9px] font-black tracking-widest uppercase rounded-xl transition-all"
              >
                Revoke Access
              </button>
            )}
            {u.username === 'devlooper' && (
              <span className="text-blue-500/50 text-[8px] font-black uppercase tracking-tighter border border-blue-500/20 px-2 py-1 rounded-md">Root</span>
            )}
          </div>
        ))}
      </div>

      {editing && (
        <Modal onClose={() => setEditing(null)}>
          <UserForm 
            token={token} 
            onSuccess={() => { setEditing(null); fetchUsers(); }} 
            onCancel={() => setEditing(null)} 
            onAuthError={onAuthError} 
          />
        </Modal>
      )}
    </div>
  );
}

function UserForm({ token, onSuccess, onCancel, onAuthError }) {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(formData)
      });
      if (response.status === 401) {
        onAuthError();
        return;
      }
      if (response.ok) onSuccess();
      else {
        const err = await response.json();
        alert(err.error || 'Creation failed');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in zoom-in-95 duration-500">
      <div>
        <h3 className="text-4xl font-black text-white mb-2">Provision Access</h3>
        <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.2em]">New Identity Generation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-blue-500">System Alias</label>
          <input 
            type="text" value={formData.username} 
            onChange={e => setFormData({ ...formData, username: e.target.value })} 
            className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/30 transition-all font-medium" 
            placeholder="Username" required 
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black ml-1 uppercase tracking-widest text-zinc-500">Security Key</label>
          <input 
            type="password" value={formData.password} 
            onChange={e => setFormData({ ...formData, password: e.target.value })} 
            className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500/30 transition-all font-medium" 
            placeholder="••••••••" required 
          />
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button type="button" onClick={onCancel} className="flex-1 px-8 py-4 bg-white/5 text-zinc-500 font-black text-[10px] uppercase tracking-widest rounded-2xl hover:text-white transition-all">Cancel</button>
        <button type="submit" disabled={saving} className="flex-[2] bg-blue-600 hover:bg-blue-500 text-white font-black text-[10px] uppercase tracking-widest py-4 rounded-2xl transition-all shadow-[0_15px_30px_rgba(37,99,235,0.2)]">
          {saving ? 'provisioning...' : 'Establish Identity'}
        </button>
      </div>
    </form>
  );
}
