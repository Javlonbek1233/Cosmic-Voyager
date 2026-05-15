import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  Map as MapIcon, 
  Zap, 
  Shield, 
  Activity, 
  Clock, 
  Globe, 
  ChevronRight,
  Info,
  AlertTriangle
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function App() {
  const [intel, setIntel] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [oxygen, setOxygen] = useState(82.4);
  const [velocity, setVelocity] = useState(0.94);
  const [sector, setSector] = useState('Veridian Nebula Sector 4');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchCosmicIntel = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/cosmic-intel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sector }),
      });
      const data = await response.json();
      setIntel(data.intel);
    } catch (error) {
      console.error('Error fetching intel:', error);
      setIntel('Error: Failed to establish secure uplink with Deep Space Network.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#020205] text-white font-sans selection:bg-blue-500/30">
      {/* Cosmic Background Layer */}
      <div className="absolute inset-0 z-0">
        <div className="stars absolute inset-0 opacity-40"></div>
        <div className="nebula-purple absolute top-[-10%] left-[-10%] w-[80%] h-[80%] rounded-full"></div>
        <div className="nebula-blue absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full"></div>
        
        {/* Black Hole */}
        <div className="absolute top-[15%] right-[15%] w-48 h-48 pointer-events-none">
          <div className="black-hole-outer absolute inset-0 bg-black rounded-full transition-all duration-1000 hover:scale-110"></div>
          <div className="absolute inset-[-10px] border-[1px] border-orange-500/30 rounded-full blur-sm animate-pulse"></div>
          <div className="absolute inset-[-4px] border-[2px] border-white/20 rounded-full"></div>
        </div>
      </div>

      {/* HUD Overlay Layer */}
      <div className="relative z-10 flex flex-col h-full p-6 md:p-10">
        {/* Top Navigation / Status */}
        <header className="flex flex-col md:flex-row justify-between items-start gap-4 mb-auto">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel rounded-2xl p-4 w-full md:w-64 shimmer"
          >
            <div className="text-[10px] uppercase tracking-[0.2em] text-blue-400 mb-1 font-mono">Deep Space Vessel</div>
            <div className="text-xl font-bold tracking-tight">X-1 ORIENT STAR</div>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
              <div className="text-[11px] text-white/60">SYSTEMS NOMINAL</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col items-end gap-3 w-full md:w-auto"
          >
            <div className="glass-panel rounded-full px-5 py-2 flex items-center gap-3 w-full md:w-auto">
              <Clock className="w-4 h-4 text-blue-400" />
              <div className="text-[11px] text-white/50 tracking-widest font-mono">CHRONO</div>
              <div className="font-mono text-sm">
                {currentTime.getFullYear()}.12.04 | {currentTime.toLocaleTimeString()}
              </div>
            </div>
            <div className="glass-panel rounded-full px-5 py-2 flex items-center gap-3 w-full md:w-auto">
              <Globe className="w-4 h-4 text-indigo-400" />
              <div className="text-[11px] text-white/50 tracking-widest font-mono">LOCATION</div>
              <div className="text-sm italic">{sector}</div>
            </div>
          </motion.div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col items-center justify-center text-center py-10">
          <AnimatePresence mode="wait">
            {!intel ? (
              <motion.div
                key="hero"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl"
              >
                <div className="mb-10 relative group">
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-40 h-40 mx-auto rounded-full border-2 border-white/20 flex items-center justify-center backdrop-blur-md glass-panel relative z-10"
                  >
                     <div className="w-28 h-28 bg-gradient-to-tr from-white/10 to-transparent rounded-full flex items-center justify-center">
                        <Rocket className="w-16 h-16 text-blue-100 opacity-80" />
                     </div>
                  </motion.div>
                  <div className="absolute inset-0 bg-blue-500/20 blur-[60px] rounded-full group-hover:bg-blue-500/30 transition-colors"></div>
                </div>
                
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 mb-4 uppercase">
                  Aeon Cloud
                </h1>
                
                <div className="inline-block px-8 py-2 rounded-full border border-blue-500/30 bg-blue-500/5 backdrop-blur-md mb-8">
                  <p className="text-xs md:text-sm tracking-[0.3em] font-semibold text-blue-300 uppercase">Hyper-Expansion Phase Initiated</p>
                </div>

                <div className="flex justify-center gap-4">
                  <button 
                    onClick={fetchCosmicIntel}
                    disabled={loading}
                    className="px-8 py-4 bg-blue-600/90 hover:bg-blue-500 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 flex items-center gap-3 shadow-lg shadow-blue-900/20"
                  >
                    {loading ? (
                      <Zap className="w-5 h-5 animate-spin" />
                    ) : (
                      <Zap className="w-5 h-5" />
                    )}
                    GATHER INTEL
                  </button>
                  <button className="px-8 py-4 glass-panel hover:bg-white/10 rounded-2xl font-bold transition-all flex items-center gap-3">
                    <MapIcon className="w-5 h-5 text-indigo-400" />
                    STAR CHART
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="intel"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card max-w-2xl w-full p-8 rounded-[2.5rem] text-left relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <Activity className="w-24 h-24" />
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-blue-500/20 rounded-xl">
                    <Info className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-xs font-mono text-blue-400 tracking-[0.2em] uppercase">Intelligence Report</h2>
                    <p className="text-lg font-bold">SECTOR ANALYSIS COMPLETE</p>
                  </div>
                </div>
                
                <div className="prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown>{intel}</ReactMarkdown>
                </div>

                <button 
                  onClick={() => setIntel('')}
                  className="mt-8 text-sm font-bold text-white/50 hover:text-white flex items-center gap-2 transition-colors group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  DISMISS LOG
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Bottom Telemetry Grid */}
        <footer className="mt-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <TelemetryCard 
            label="Velocity" 
            value={velocity} 
            unit="LY/H" 
            progress={velocity * 100} 
            color="bg-blue-500" 
            icon={<Zap className="w-4 h-4" />}
          />
          <TelemetryCard 
            label="Oxygen Reserve" 
            value={oxygen} 
            unit="%" 
            progress={oxygen} 
            color="bg-cyan-400" 
            icon={<Shield className="w-4 h-4" />}
          />
          <TelemetryCard 
            label="Radiation" 
            value="Low" 
            unit="2.1 mSv" 
            progress={15} 
            color="bg-green-400" 
            icon={<Activity className="w-4 h-4" />}
          />

          <div className="glass-card rounded-3xl p-6 flex flex-col justify-center items-center gap-4 group cursor-pointer hover:bg-white/10 transition-colors">
            <div className="text-[10px] text-white/40 tracking-[0.2em] uppercase font-mono">Quick Actions</div>
            <div className="flex gap-3 w-full">
              <button className="flex-1 h-12 rounded-xl glass-panel flex items-center justify-center text-xs font-bold hover:bg-white/20 transition-all active:scale-95 uppercase tracking-wider">NAV</button>
              <button className="flex-1 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-xs font-black transition-all hover:bg-blue-500 active:scale-95 uppercase tracking-widest shadow-lg shadow-blue-900/40">WARP</button>
            </div>
          </div>
        </footer>
      </div>

      {/* Decorative HUD Scan Lines */}
      <div className="scanlines absolute inset-0"></div>
    </div>
  );
}

function TelemetryCard({ label, value, unit, progress, color, icon }: any) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-card rounded-3xl p-6 flex flex-col gap-2 relative overflow-hidden"
    >
      <div className="flex justify-between items-start">
        <span className="text-[10px] text-white/40 tracking-widest uppercase font-mono">{label}</span>
        <span className="opacity-40">{icon}</span>
      </div>
      <span className="text-3xl font-light tracking-tight">
        {value} <span className="text-sm opacity-50 ml-1">{unit}</span>
      </span>
      <div className="w-full h-1 bg-white/5 mt-3 overflow-hidden rounded-full">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={`h-full ${color} shadow-[0_0_10px_rgba(255,255,255,0.2)]`}
        ></motion.div>
      </div>
    </motion.div>
  );
}
