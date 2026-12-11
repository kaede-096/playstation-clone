import React from 'react';
import { Sparkles, Save, Disc } from 'lucide-react';

export const ScreenMonitor = ({
  powerOn,
  insertedGame,
  bootCount,
  onOpenMemoryCard,
  onOpenCDPlayer
}) => {
  return (
    <div className="w-full aspect-video rounded-3xl bg-[#000000] border border-white/15 shadow-[0_20px_50px_rgba(0,112,209,0.2)] overflow-hidden flex flex-col items-center justify-center relative p-6 sm:p-10 text-white font-sans">
      {!powerOn ? (
        <div className="text-center space-y-2">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-neutral-500 text-xs font-bold tracking-widest uppercase">
            No Signal • Console Power Off
          </span>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col justify-between bg-gradient-to-b from-[#003791]/20 via-[#000000] to-[#000000] rounded-2xl p-6 border border-white/10">
          <div className="flex justify-between items-center text-xs font-bold text-neutral-400 border-b border-white/10 pb-4">
            <span className="text-[#0070d1] uppercase tracking-wider">PlayStation System BIOS V2.2</span>
            <span className="bg-white/10 px-3 py-1 rounded-full text-white">Boot Count: {bootCount}</span>
          </div>

          <div className="flex flex-col items-center justify-center space-y-5 my-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#003791]/90 border border-[#0070d1] text-white text-xs font-extrabold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-sky-300" />
              <span>System Active</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              SONY COMPUTER ENTERTAINMENT
            </h2>

            <p className="text-sm font-semibold text-sky-300">
              {insertedGame ? `Loaded Disc: ${insertedGame.title}` : 'No Disc Inserted in Tray'}
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <button
                onClick={onOpenMemoryCard}
                className="flex items-center gap-2 px-6 py-3 bg-[#0070d1] hover:bg-[#005bb5] text-white font-bold rounded-full text-xs sm:text-sm transition cursor-pointer shadow-[0_0_20px_rgba(0,112,209,0.4)]"
              >
                <Save className="w-4 h-4" />
                <span>Memory Card Manager</span>
              </button>
              <button
                onClick={onOpenCDPlayer}
                className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold rounded-full text-xs sm:text-sm transition cursor-pointer"
              >
                <Disc className="w-4 h-4" />
                <span>CD Player</span>
              </button>
            </div>
          </div>

          <div className="text-center text-[11px] text-neutral-500 font-medium">
            © Sony Interactive Entertainment Inc. • PlayStation System Interface
          </div>
        </div>
      )}
    </div>
  );
};