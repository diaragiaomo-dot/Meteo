/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CloudRain, Wind, Thermometer, Droplets, Map as MapIcon, Search } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '00:00', temp: 18 },
  { time: '04:00', temp: 16 },
  { time: '08:00', temp: 20 },
  { time: '12:00', temp: 24 },
  { time: '16:00', temp: 23 },
  { time: '20:00', temp: 19 },
];

export default function App() {
  const [activeLayer, setActiveLayer] = useState('Temperature');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden flex flex-col">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10 p-6 flex justify-between items-center bg-slate-950/80 backdrop-blur-sm border-b border-sky-900/30">
        <h1 className="text-xl font-bold tracking-tighter text-white italic">AERIS<span className="text-sky-400">GLOBAL</span></h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search location..." 
            className="bg-slate-900 border border-slate-800 rounded-lg py-2 pl-10 pr-4 w-64 focus:ring-2 focus:ring-sky-500 outline-none text-sm placeholder-slate-500"
          />
        </div>
      </header>

      {/* Map Content (Placeholder) */}
      <main className="flex-grow relative z-0 bg-slate-950">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_120%,#0c4a6e_0%,#020617_60%)]" />
        <div className="absolute inset-0 flex items-center justify-center text-slate-600 font-mono text-xl">
          [ 3D Globe Visualization ]
        </div>
      </main>

      {/* Dashboard Panels */}
      <section className="absolute bottom-6 left-6 right-6 z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Weather Summary Card */}
        <div className="bg-slate-900/70 backdrop-blur-md border border-sky-900/30 rounded-2xl p-6 shadow-xl">
          <div className="flex justify-between items-start">
            <h2 className="text-sm font-medium text-slate-400">Current Conditions</h2>
            <span className="text-xs bg-sky-500/10 text-sky-300 px-3 py-1 rounded-full border border-sky-500/20">Live Feed</span>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <Thermometer className="w-12 h-12 text-sky-400" />
            <div>
              <span className="text-5xl font-light tracking-tighter">24°</span>
              <p className="text-slate-400 font-mono text-sm">Clear Skies</p>
            </div>
          </div>
        </div>

        {/* Chart Card */}
        <div className="bg-slate-900/70 backdrop-blur-md border border-sky-900/30 rounded-2xl p-6 shadow-xl col-span-2 md:col-span-1">
          <h2 className="text-sm font-medium text-slate-400 mb-4">Temperature Trend</h2>
          <div className="h-32 -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <Line type="monotone" dataKey="temp" stroke="#38bdf8" strokeWidth={3} dot={false} />
                <XAxis dataKey="time" hide />
                <YAxis hide />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '0.75rem', border: '1px solid #1e293b' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Controls Card */}
        <div className="bg-slate-900/70 backdrop-blur-md border border-sky-900/30 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <h2 className="text-sm font-medium text-slate-400">Atmospheric Layers</h2>
          <div className="flex gap-2 mt-4">
            {['Temperature', 'Wind', 'Rain'].map(layer => (
              <button 
                key={layer}
                onClick={() => setActiveLayer(layer)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeLayer === layer ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
              >
                {layer}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

