import React from 'react';
import { Save, Trash2 } from 'lucide-react';

export const MemoryCardManager = ({ saveBlocks, setSaveBlocks }) => {
  const handleDelete = (id) => {
    setSaveBlocks(saveBlocks.filter((b) => b.id !== id));
  };

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl bg-[#121215] border border-white/10 p-6 sm:p-10 shadow-2xl font-sans text-white space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/10">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0070d1] block mb-1">
            Storage Management • SCPH-1020
          </span>
          <h2 className="text-2xl font-black text-white flex items-center gap-2.5">
            <Save className="w-5 h-5 text-[#0070d1]" />
            <span>Memory Card (Slot 1)</span>
          </h2>
        </div>
        <span className="bg-[#003791]/40 border border-[#0070d1] text-sky-300 text-xs font-bold px-4 py-1.5 rounded-full w-fit">
          15 Blocks Available
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {saveBlocks.map((block) => (
          <div
            key={block.id}
            className="bg-[#18181c] border border-white/10 hover:border-[#0070d1] rounded-2xl p-4 flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-xl ${block.iconColor} flex items-center justify-center font-black text-white text-sm shadow-lg`}
              >
                PS
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{block.gameTitle}</h4>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {block.blocksUsed} Blocks • {block.timestamp}
                </p>
              </div>
            </div>
            <button
              onClick={() => handleDelete(block.id)}
              className="p-2.5 rounded-full bg-white/5 hover:bg-red-500/20 text-neutral-400 hover:text-red-400 transition cursor-pointer"
              aria-label="Delete Save Block"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {saveBlocks.length === 0 && (
          <div className="col-span-2 text-center py-14 bg-[#141414] rounded-2xl border border-white/10 text-sm font-semibold text-neutral-400">
            No saved game data found on Memory Card.
          </div>
        )}
      </div>
    </div>
  );
};