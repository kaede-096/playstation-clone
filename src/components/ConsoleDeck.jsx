import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { playClickSound, playLaserSeekSound } from '../utils/audioSynth';
import { ScreenMonitor } from './ScreenMonitor';
import { RefreshCw, Layers, Tv, Disc, Power, Sparkles } from 'lucide-react';

export default function ConsoleDeck({
  powerOn,
  togglePower,
  discTrayOpen,
  toggleDiscTray,
  insertedGame,
  onOpenMemoryCard,
  onOpenCDPlayer,
  saveBlocks,
  bootCount,
  triggerReset
}) {
  const [activeDeckView, setActiveDeckView] = useState('hardware');

  const containerRef = useRef(null);
  const trayRef = useRef(null);
  const powerBtnRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
      );
    }
  }, []);

  useEffect(() => {
    if (trayRef.current) {
      if (discTrayOpen) {
        gsap.to(trayRef.current, {
          scale: 1.04,
          y: -8,
          boxShadow: '0 25px 50px -12px rgba(0, 112, 209, 0.35)',
          duration: 0.4,
          ease: 'power3.out'
        });
      } else {
        gsap.to(trayRef.current, {
          scale: 1,
          y: 0,
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
          duration: 0.4,
          ease: 'power3.out'
        });
      }
    }
  }, [discTrayOpen]);

  const handlePowerClick = () => {
    playClickSound('heavy');
    if (powerBtnRef.current) {
      gsap.fromTo(
        powerBtnRef.current,
        { scale: 0.95 },
        { scale: 1, duration: 0.2, ease: 'back.out(2)' }
      );
    }
    togglePower();
  };

  return (
    <div ref={containerRef} className="w-full max-w-[1440px] mx-auto space-y-8 font-sans text-white">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#003791]/80 border border-[#0070d1] text-white text-[10px] font-extrabold tracking-widest uppercase mb-2">
            <Sparkles className="w-3 h-3 text-sky-300" />
            <span>SCPH-1001 • PlayStation Hardware</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Console Hardware Deck
          </h2>
          <p className="text-sm text-neutral-400 mt-1">
            Interactive PlayStation chassis and live BIOS display monitor.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#161616] p-1.5 rounded-full border border-white/10">
          <button
            onClick={() => {
              playClickSound('light');
              setActiveDeckView('hardware');
            }}
            className={`flex items-center gap-2 px-5 py-2 text-xs sm:text-sm font-bold rounded-full transition-all cursor-pointer ${
              activeDeckView === 'hardware'
                ? 'bg-[#0070d1] text-white shadow-[0_0_20px_rgba(0,112,209,0.5)]'
                : 'text-neutral-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Chassis</span>
          </button>
          <button
            onClick={() => {
              playClickSound('light');
              setActiveDeckView('screen');
            }}
            className={`flex items-center gap-2 px-5 py-2 text-xs sm:text-sm font-bold rounded-full transition-all cursor-pointer ${
              activeDeckView === 'screen'
                ? 'bg-[#0070d1] text-white shadow-[0_0_20px_rgba(0,112,209,0.5)]'
                : 'text-neutral-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <Tv className="w-4 h-4" />
            <span>BIOS Screen</span>
            {powerOn && <span className="w-2 h-2 rounded-full bg-sky-300 animate-ping" />}
          </button>
        </div>
      </div>

      {activeDeckView === 'screen' ? (
        <ScreenMonitor
          powerOn={powerOn}
          insertedGame={insertedGame}
          bootCount={bootCount}
          onOpenMemoryCard={onOpenMemoryCard}
          onOpenCDPlayer={onOpenCDPlayer}
          saveBlocks={saveBlocks}
        />
      ) : (
        <div className="relative w-full rounded-3xl bg-[#121215] border border-white/10 shadow-2xl p-6 sm:p-12">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Power Switch */}
            <div className="md:col-span-3 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#18181c] border border-white/10">
              <button
                ref={powerBtnRef}
                onClick={handlePowerClick}
                className={`w-24 h-24 rounded-full flex flex-col items-center justify-center border-2 transition-all cursor-pointer ${
                  powerOn
                    ? 'bg-[#003791]/40 border-[#0070d1] shadow-[0_0_30px_rgba(0,112,209,0.5)] text-sky-300'
                    : 'bg-[#0b0b0b] border-white/15 text-neutral-500 hover:border-white/30'
                }`}
              >
                <Power className="w-7 h-7 mb-1" />
                <span className="text-[10px] font-extrabold tracking-widest uppercase">
                  {powerOn ? 'ACTIVE' : 'STANDBY'}
                </span>
              </button>
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider mt-4">
                Power Switch
              </span>
            </div>

            {/* Disc Tray */}
            <div className="md:col-span-6 flex flex-col items-center justify-center">
              <div
                ref={trayRef}
                className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-b from-[#1a1a1f] to-[#0b0b0b] border border-white/15 shadow-2xl flex items-center justify-center p-4 cursor-pointer group"
                onClick={() => {
                  playClickSound('medium');
                  playLaserSeekSound();
                  toggleDiscTray();
                }}
              >
                {!discTrayOpen ? (
                  <div className="w-full h-full rounded-full bg-[#141414] border border-white/10 flex flex-col items-center justify-center text-center p-6 group-hover:border-[#0070d1] transition-colors">
                    <Disc className="w-12 h-12 text-neutral-500 group-hover:text-[#0070d1] transition-colors mb-3" />
                    <span className="text-sm font-black tracking-widest text-white">PLAYSTATION</span>
                    <span className="text-xs font-semibold text-[#0070d1] mt-1.5">
                      Click to Open Lid
                    </span>
                  </div>
                ) : (
                  <div className="w-full h-full rounded-full bg-[#000000] border-2 border-[#0070d1] flex flex-col items-center justify-center p-4 text-center relative shadow-[inset_0_0_30px_rgba(0,112,209,0.25)]">
                    {insertedGame ? (
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0070d1]">
                          Loaded Disc
                        </span>
                        <div className="text-sm font-black text-white max-w-[160px] truncate">
                          {insertedGame.title}
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs font-bold text-neutral-400 tracking-wider uppercase">
                        Tray Empty
                      </span>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        playClickSound('medium');
                        toggleDiscTray();
                      }}
                      className="mt-4 px-5 py-1.5 rounded-full bg-[#0070d1] hover:bg-[#005bb5] text-white text-xs font-bold cursor-pointer transition shadow-md"
                    >
                      Close Lid
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="md:col-span-3 flex flex-col items-center justify-center gap-3.5 p-6 rounded-2xl bg-[#18181c] border border-white/10">
              <button
                onClick={() => {
                  playClickSound('medium');
                  playLaserSeekSound();
                  toggleDiscTray();
                }}
                className="w-full py-3 rounded-full bg-[#003791] hover:bg-[#0070d1] text-white text-xs font-extrabold tracking-wider uppercase transition cursor-pointer shadow-md"
              >
                Open Lid
              </button>
              <button
                onClick={() => {
                  playClickSound('heavy');
                  triggerReset();
                }}
                className="w-full py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-extrabold tracking-wider uppercase transition cursor-pointer flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}