import React from 'react';
import { Search, ShoppingCart, Menu, X, ChevronDown } from 'lucide-react';

const PlayStationLogo = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 50 50" fill="currentColor">
    <path d="M18.9 10.4v28.6l6.4 2.1V17.4c0-1.4.6-2.3 1.7-2 1.3.4 1.6 1.5 1.6 2.9v10.2c4.1 2 7.3 0 7.3-5.4 0-5.5-1.9-8-7.6-10-2.4-.8-6.4-2.1-9.4-2.7zm-1.6 23.1L8.1 36.8c-3.2 1.1-3.8 2.9-1.2 3.8 2.6.9 7.2.8 10.4-.3l.1-.1v-3.5l-2.6.9c-1.5.5-3.2.5-3.9.1-.7-.4-.2-1.1 1.3-1.6l5.1-1.8v-3.8zm25.4-1.8c-2.8-.9-6.6-1.2-10.1-.6l-2.1.4v3.6l4.6-1.6c1.5-.5 3.2-.5 3.9-.1.7.4.2 1.1-1.3 1.6l-7.2 2.5v3.6l12.2-4.3c3.2-1.1 3.8-2.9 1.2-3.8-.4-.2-.8-.3-1.2-.5z" />
  </svg>
);

const SonyWordmark = () => (
  <span className="font-serif tracking-[0.25em] font-bold text-xs sm:text-sm text-white select-none">
    SONY
  </span>
);

const NAV_ITEMS = [
  { label: "Games", target: "catalog" },
  { label: "PS5", target: "hardware" },
  { label: "PS4", target: "catalog" },
  { label: "Services", target: "psplus" },
  { label: "Accessories", target: "hardware" },
  { label: "News", target: "hero" },
  { label: "Store", target: "catalog" }
];

export default function Navbar({
  searchQuery,
  setSearchQuery,
  searchOpen,
  setSearchOpen,
  totalCartItems,
  setCartOpen,
  mobileMenuOpen,
  setMobileMenuOpen,
  scrollToSection,
  setSelectedCategory,
  triggerToast
}) {
  return (
    <>
      {/* SONY TOP BAR */}
      <div className="bg-[#000000] border-b border-white/10 h-9 px-4 sm:px-8 flex items-center justify-end">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="hover:opacity-80 transition-opacity"
        >
          <SonyWordmark />
        </a>
      </div>

      {/* STICKY NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#0b0b0b]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 lg:gap-8">
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-2.5 text-[#0070d1] hover:text-white transition-colors group focus:outline-none cursor-pointer"
            >
              <PlayStationLogo className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
              <span className="hidden xl:inline-block font-bold tracking-tight text-white text-lg">
                PlayStation<span className="text-[#0070d1]">.Store</span>
              </span>
            </button>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.target)}
                  className="px-3.5 py-2 rounded-full text-sm font-semibold text-neutral-200 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div
              className={`flex items-center bg-[#161616] border transition-all rounded-full px-3.5 py-1.5 ${
                searchOpen || searchQuery
                  ? "border-[#0070d1] w-44 sm:w-64"
                  : "border-white/15 w-36 sm:w-56 hover:border-white/30"
              }`}
            >
              <Search className="w-4 h-4 text-neutral-400 shrink-0 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setSearchOpen(false)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Store..."
                className="bg-transparent text-sm text-white placeholder-neutral-400 focus:outline-none w-full"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-neutral-400 hover:text-white ml-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              onClick={() => triggerToast("Signed in as PSN_PlayerPH (PS Plus Deluxe)")}
              className="hidden sm:inline-flex items-center justify-center bg-[#0070d1] hover:bg-[#005bb5] text-white text-sm font-bold px-4 py-1.5 rounded-full transition-all shadow-[0_0_20px_rgba(0,112,209,0.35)] cursor-pointer"
            >
              Sign In
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 rounded-full bg-[#161616] hover:bg-[#222222] border border-white/15 text-white transition-all cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#0070d1] text-white text-[11px] font-extrabold flex items-center justify-center border-2 border-[#0b0b0b]">
                  {totalCartItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full bg-[#161616] border border-white/15 text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0b0b0b] border-b border-white/10 px-4 py-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.target)}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-left text-sm font-semibold text-neutral-200 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        )}
      </header>
    </>
  );
}