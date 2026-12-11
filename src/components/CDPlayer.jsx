import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Disc } from 'lucide-react';

export const CDPlayer = ({ powerOn }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [track, setTrack] = useState(1);

  return (
    <div className="w-full max-w-2xl mx-auto rounded-3xl bg-[#121215] border border-white/10 p-6 sm:p-10 shadow-2xl font-sans text-white">
      <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-8">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0070d1] block mb-1">
            Digital Audio Interface
          </span>
          <h2 className="text-2xl font-black text-white flex items-center gap-2.5">
            <Disc className={`w-6 h-6 text-[#0070d1] ${isPlaying ? 'animate-spin' : ''}`} />
            <span>CD Player System</span>
          </h2>
        </div>
        <span className="bg-white/10 text-neutral-300 text-xs font-bold px-3.5 py-1 rounded-full">
          SCPH-1001
        </span>
      </div>

      {!powerOn ? (
        <div className="text-center py-16 bg-[#18181c] rounded-2xl border border-white/10 text-neutral-400 text-sm font-semibold">
          Console power is currently off. Turn on power to play audio CDs.
        </div>
      ) : (
        <div className="space-y-8">
          <div className="bg-[#0b0b0b] rounded-2xl p-8 border border-white/10 text-center space-y-2 shadow-inner">
            <span className="inline-block px-3 py-0.5 rounded-full bg-[#0070d1]/20 text-[#0070d1] text-xs font-extrabold uppercase tracking-wider">
              Track 0{track}
            </span>
            <div className="text-4xl sm:text-5xl font-black tracking-tight text-white py-1">
              02 : 45
            </div>
            <div className="text-xs font-medium text-neutral-400">
              PlayStation Digital Stereo Audio
            </div>
          </div>

          <div className="flex justify-center items-center gap-4">
            <button
              onClick={() => setTrack((t) => Math.max(1, t - 1))}
              className="p-4 rounded-full bg-[#18181c] hover:bg-white/15 border border-white/10 text-white transition cursor-pointer"
              aria-label="Previous Track"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-5 rounded-full bg-[#0070d1] hover:bg-[#005bb5] text-white transition cursor-pointer shadow-[0_0_25px_rgba(0,112,209,0.5)]"
              aria-label="Play or Pause"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
            </button>
            <button
              onClick={() => setTrack((t) => Math.min(8, t + 1))}
              className="p-4 rounded-full bg-[#18181c] hover:bg-white/15 border border-white/10 text-white transition cursor-pointer"
              aria-label="Next Track"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};