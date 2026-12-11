import React from 'react';
import { Cpu } from 'lucide-react';

export const DesignSpecs = () => {
  return (
    <div className="w-full max-w-3xl mx-auto rounded-3xl bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 p-8 shadow-2xl font-mono text-zinc-100 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
        <h2 className="text-sm font-bold text-blue-400 flex items-center gap-2">
          <Cpu className="w-4 h-4" /> TECHNICAL SPECIFICATIONS - SONY PLAYSTATION
        </h2>
      </div>

      <div className="space-y-4 text-xs">
        <div className="flex justify-between p-4 bg-black/40 rounded-2xl border border-zinc-800/60">
          <span className="text-zinc-500">CPU</span>
          <span className="font-bold text-zinc-200">33.8688 MHz MIPS R3000A-compatible 32-bit RISC</span>
        </div>
        <div className="flex justify-between p-4 bg-black/40 rounded-2xl border border-zinc-800/60">
          <span className="text-zinc-500">GPU</span>
          <span className="font-bold text-zinc-200">Sony GPU (360,000 polygons/sec)</span>
        </div>
        <div className="flex justify-between p-4 bg-black/40 rounded-2xl border border-zinc-800/60">
          <span className="text-zinc-500">RAM</span>
          <span className="font-bold text-zinc-200">2 Megabytes Main RAM, 1 Megabyte Video RAM</span>
        </div>
        <div className="flex justify-between p-4 bg-black/40 rounded-2xl border border-zinc-800/60">
          <span className="text-zinc-500">Storage</span>
          <span className="font-bold text-zinc-200">2x Speed CD-ROM & Memory Card (1Mb / 128 blocks)</span>
        </div>
      </div>
    </div>
  );
};