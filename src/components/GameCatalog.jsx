import React from 'react';
import { Star, Heart, Gamepad2 } from 'lucide-react';

export default function GameCatalog({
  filteredGames,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  wishlist,
  toggleWishlist,
  setQuickViewGame,
  handleAddToCart
}) {
  return (
    <section id="catalog" className="py-16 sm:py-20 bg-[#0b0b0b] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[#0070d1] text-xs font-extrabold uppercase tracking-[0.2em] mb-2">
              PlayStation™Store Digital Catalog
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Great Games Out Now & Coming Soon
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["All", "PS5 Exclusives", "Action/Adventure", "RPG", "Sports"].map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0070d1] text-white shadow-[0_0_20px_rgba(0,112,209,0.5)]"
                      : "bg-[#161616] text-neutral-300 hover:bg-[#222222] hover:text-white border border-white/10"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {searchQuery && (
          <div className="mb-6 flex items-center justify-between bg-[#141414] border border-white/10 px-4 py-3 rounded-2xl">
            <span className="text-sm text-neutral-300">
              Showing {filteredGames.length} result(s) for <strong className="text-white">"{searchQuery}"</strong>
            </span>
            <button
              onClick={() => setSearchQuery("")}
              className="text-xs font-bold text-[#0070d1] hover:underline cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        )}

        {filteredGames.length === 0 ? (
          <div className="text-center py-20 bg-[#121212] rounded-3xl border border-white/10">
            <Gamepad2 className="w-12 h-12 text-neutral-600 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-white mb-1">No titles match your filter</h3>
            <p className="text-sm text-neutral-400 mb-5">Try switching categories or clearing your search query.</p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="bg-[#0070d1] hover:bg-[#005bb5] text-white text-sm font-bold px-6 py-2.5 rounded-full cursor-pointer"
            >
              Show All Games
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredGames.map((game) => {
              const isWishlisted = wishlist.includes(game.id);
              return (
                <div
                  key={game.id}
                  onClick={() => setQuickViewGame(game)}
                  className="gsap-game-card group bg-[#141414] border border-white/10 rounded-2xl overflow-hidden hover:border-[#0070d1] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-lg hover:shadow-[0_10px_30px_rgba(0,112,209,0.3)]"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1a1a1a]">
                      <img
                        src={game.image}
                        alt={game.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      
                      <div className="absolute top-3 left-3">
                        <span className="bg-white text-black font-extrabold text-[10px] px-2 py-0.5 rounded shadow">
                          {game.platform}
                        </span>
                      </div>

                      <button
                        onClick={(e) => toggleWishlist(game.id, e)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition-colors cursor-pointer"
                      >
                        <Heart className={`w-4 h-4 ${isWishlisted ? "fill-red-500 text-red-500" : "text-white"}`} />
                      </button>

                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-semibold text-neutral-300">
                        <span className="truncate">{game.developer}</span>
                        <span className="flex items-center gap-1 text-amber-400 font-bold shrink-0">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          {game.rating}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 space-y-1.5">
                      <span className="text-[10px] font-bold text-[#0070d1] uppercase tracking-wider">
                        {game.badge}
                      </span>
                      <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors line-clamp-1">
                        {game.title}
                      </h3>
                      <p className="text-xs text-neutral-400 line-clamp-2">{game.description}</p>
                    </div>
                  </div>

                  <div className="p-4 pt-0 flex items-center justify-between border-t border-white/5 mt-2 pt-3">
                    <div>
                      <span className="text-[10px] text-neutral-400 block">Digital Price</span>
                      <span className="text-lg font-black text-white">${game.price.toFixed(2)}</span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(game);
                      }}
                      className="bg-[#003791] hover:bg-[#0070d1] text-white text-xs font-bold px-4 py-2.5 rounded-full transition-all shadow-md cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}