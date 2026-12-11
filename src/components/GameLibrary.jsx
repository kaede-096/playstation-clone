import React from 'react';
import { CLASSIC_GAMES } from '../data/gamesData';
import { Play, Star } from 'lucide-react';

export const GameLibrary = ({ onSelectGame }) => {
  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-8 font-sans text-white">
      <div>
        <p className="text-[#0070d1] text-xs font-extrabold uppercase tracking-[0.2em] mb-2">
          PlayStation™Classics Catalog
        </p>
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
          Classic Game Library
        </h2>
        <p className="text-sm text-neutral-400 mt-1">
          Select a title to insert into the PlayStation console deck.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CLASSIC_GAMES.map((game) => (
          <div
            key={game.id}
            className="group bg-[#141414] border border-white/10 rounded-2xl overflow-hidden hover:border-[#0070d1] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-[0_10px_30px_rgba(0,112,209,0.3)]"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1a1a1a]">
                {game.coverImage ? (
                  <img
                    src={game.coverImage}
                    alt={game.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs font-bold text-neutral-500">
                    {game.title}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />

                <div className="absolute top-3 left-3">
                  <span className="bg-white text-black font-extrabold text-[10px] px-2.5 py-0.5 rounded shadow">
                    {game.releaseYear}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-semibold text-neutral-300">
                  <span className="truncate">{game.genre}</span>
                  {game.rating && (
                    <span className="flex items-center gap-1 text-amber-400 font-bold shrink-0">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {game.rating}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5 space-y-2">
                <span className="text-[10px] font-bold text-[#0070d1] uppercase tracking-wider">
                  PlayStation Classic Disc
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                  {game.title}
                </h3>
                <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                  {game.synopsis}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => onSelectGame(game)}
                className="w-full py-3 rounded-full bg-[#003791] hover:bg-[#0070d1] text-white text-xs font-extrabold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Insert & Play
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};