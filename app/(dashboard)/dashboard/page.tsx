"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Activity, Globe, Zap } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-6xl mx-auto"
      >
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tighter">COMMAND CENTER</h1>
            <p className="text-slate-400">All systems operational.</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Secure Connection</span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Global Connectivity", value: "99.9%", icon: Globe },
            { label: "System Latency", value: "12ms", icon: Zap },
            { label: "Active Nodes", value: "4,209", icon: Activity },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl backdrop-blur-sm"
            >
              <item.icon className="w-5 h-5 text-slate-500 mb-4" />
              <p className="text-slate-400 text-sm">{item.label}</p>
              <p className="text-3xl font-bold mt-1 tracking-tight">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}