import React, { useState } from 'react';
import { Gamepad2 } from 'lucide-react';

export const ControllerTester = () => {
  const [activeBtn, setActiveBtn] = useState('None');

  return (
    <div className="w-full max-w-2xl mx-auto rounded-3xl bg-[#121215] border border-white/10 p-6 sm:p-10 shadow-2xl font-sans text-white space-y-6">
      <div className="flex items-center justify-between pb-5 border-b border-white/10">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0070d1] block mb-1">
            Hardware Diagnostics • SCPH-1200
          </span>
          <h2 className="text-2xl font-black text-white flex items-center gap-2.5">
            <Gamepad2 className="w-6 h-6 text-[#0070d1]" />
            <span>Controller Input Tester</span>
          </h2>
        </div>
      </div>

      <div className="text-center py-8 bg-[#0b0b0b] rounded-2xl border border-white/10 shadow-inner">
        <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
          Active Button Input
        </span>
        <div className="text-3xl font-black text-sky-300 mt-1.5">{activeBtn}</div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {['Triangle', 'Square', 'Circle', 'Cross', 'L1', 'R1', 'L2', 'R2', 'Start', 'Select'].map(
          (btn) => {
            const isSelected = activeBtn === btn;
            return (
              <button
                key={btn}
                onClick={() => setActiveBtn(btn)}
                className={`py-3.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0070d1] text-white shadow-[0_0_20px_rgba(0,112,209,0.5)]'
                    : 'bg-[#18181c] hover:bg-white/15 border border-white/10 text-neutral-200'
                }`}
              >
                {btn}
              </button>
            );
          }
        )}
      </div>
    </div>
  );
};