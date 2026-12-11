import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Search,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  Star,
  Check,
  ChevronDown,
  Sparkles,
  Play,
  Info,
  Heart,
  CreditCard,
  Lock,
  Mail,
  Sun,
  Moon
} from 'lucide-react';

// --- IMPORTING LOCAL ASSETS ---
import eaSportsFcImg from './assets/EA SPORTS FC™26.png';
import finalFantasyImg from './assets/Final Fantasy VII Rebirth.png';
import ghostImg from './assets/Ghost of Tsushima.png';
import gowImg from './assets/God of War Ragnarök.png';
import gta6Img from './assets/Grand Theft AutoVI.png';
import helldiversImg from './assets/Helldivers2.png';
import horizonImg from './assets/Horizon Forbidden West.png';
import mgsDeltaImg from './assets/mgs-delta.jpg';
import nba2k26Img from './assets/NBA 2K26.png';
import ps4Img from './assets/PS4.png';
import ps5Img from './assets/PS5.png';
import spidermanImg from './assets/Spider-Man2.png';

gsap.registerPlugin(ScrollTrigger);

const PlayStationLogo = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 50 50" fill="currentColor">
    <path d="M18.9 10.4v28.6l6.4 2.1V17.4c0-1.4.6-2.3 1.7-2 1.3.4 1.6 1.5 1.6 2.9v10.2c4.1 2 7.3 0 7.3-5.4 0-5.5-1.9-8-7.6-10-2.4-.8-6.4-2.1-9.4-2.7zm-1.6 23.1L8.1 36.8c-3.2 1.1-3.8 2.9-1.2 3.8 2.6.9 7.2.8 10.4-.3l.1-.1v-3.5l-2.6.9c-1.5.5-3.2.5-3.9.1-.7-.4-.2-1.1 1.3-1.6l5.1-1.8v-3.8zm25.4-1.8c-2.8-.9-6.6-1.2-10.1-.6l-2.1.4v3.6l4.6-1.6c1.5-.5 3.2-.5 3.9-.1.7.4.2 1.1-1.3 1.6l-7.2 2.5v3.6l12.2-4.3c3.2-1.1 3.8-2.9 1.2-3.8-.4-.2-.8-.3-1.2-.5z" />
  </svg>
);

const SonyWordmark = () => (
  <span className="font-serif tracking-[0.25em] font-bold text-xs sm:text-sm select-none">
    SONY
  </span>
);

const HERO_ITEMS = [
  {
    id: 101,
    title: "Grand Theft Auto VI",
    tagline: "Welcome to Leonida.",
    description: "Experience the biggest, most immersive evolution of the Grand Theft Auto series yet, set in Vice City and the state of Leonida.",
    price: 69.99,
    platform: "PS5",
    category: "Action/Adventure",
    rating: 5.0,
    reviews: 95400,
    badge: "MOST ANTICIPATED • 2026",
    image: gta6Img,
    thumb: gta6Img,
    developer: "Rockstar Games",
    trailerVideo: "/Grand Theft Auto VI.mp4"
  },
  {
    id: 201,
    title: "PlayStation 5 Console",
    tagline: "Play Has No Limits™",
    description: "Experience lightning-fast loading with an ultra-high speed SSD, deeper immersion with haptic feedback and adaptive triggers.",
    price: 499.99,
    platform: "PS5 Hardware",
    category: "PS5 Exclusives",
    rating: 4.95,
    reviews: 120500,
    badge: "PS5 EXCLUSIVE HARDWARE",
    image: ps5Img,
    thumb: ps5Img,
    developer: "Sony Interactive Entertainment",
    trailerVideo: "/playstation-5.mp4"
  },
  {
    id: 202,
    title: "PlayStation 4 Console",
    tagline: "Greatness Awaits.",
    description: "Store your games, apps, screenshots and videos with 500GB storage. Includes DUALSHOCK®4 wireless controller.",
    price: 299.99,
    platform: "PS4 Hardware",
    category: "PS5 Exclusives",
    rating: 4.89,
    reviews: 98400,
    badge: "PS4 EXCLUSIVE HARDWARE",
    image: ps4Img,
    thumb: ps4Img,
    developer: "Sony Interactive Entertainment",
    trailerVideo: "/PlayStation 4.mp4"
  },
  {
    id: 1,
    title: "Marvel's Spider-Man 2",
    tagline: "Be Greater. Together.",
    description: "Spider-Men Peter Parker and Miles Morales face the ultimate test of strength inside and outside the mask.",
    price: 69.99,
    platform: "PS5",
    category: "PS5 Exclusives",
    rating: 4.9,
    reviews: 54200,
    badge: "PLAYSTATION STUDIOS",
    image: spidermanImg,
    thumb: spidermanImg,
    developer: "Insomniac Games",
    trailerVideo: "/Marvels Spider-Man 2.mp4"
  }
];

const CATALOG_GAMES = [
  ...HERO_ITEMS,
  {
    id: 2,
    title: "God of War Ragnarök",
    tagline: "The Norse saga reaches its thunderous conclusion.",
    description: "Embark on an epic and heartfelt journey as Kratos and Atreus struggle across all Nine Realms.",
    price: 59.99,
    platform: "PS5 / PS4",
    category: "Action/Adventure",
    rating: 4.92,
    reviews: 78900,
    badge: "VALHALLA DLC INCLUDED",
    image: gowImg,
    thumb: gowImg,
    developer: "Santa Monica Studio",
    trailerVideo: "/god-of-war-ragnarok.mp4"
  },
  {
    id: 3,
    title: "Final Fantasy VII Rebirth",
    tagline: "The Unknown Journey Continues.",
    description: "Cloud and his comrades escape Midgar and set out across the vast planet in pursuit of Sephiroth.",
    price: 69.99,
    platform: "PS5",
    category: "RPG",
    rating: 4.88,
    reviews: 34120,
    badge: "CRITICALLY ACCLAIMED",
    image: finalFantasyImg,
    thumb: finalFantasyImg,
    developer: "Square Enix",
    trailerVideo: "/Final Fantasy 7 Rebirth.mp4"
  },
  {
    id: 301,
    title: "EA SPORTS FC™ 26",
    tagline: "For The Club.",
    description: "Experience next-gen HyperMotionV volumetric data, PlayStyles optimized by Opta, and an enhanced Frostbite Engine bringing every match to life.",
    price: 69.99,
    platform: "PS5 / PS4",
    category: "Sports",
    rating: 4.75,
    reviews: 31200,
    badge: "NEW SEASON • ULTIMATE TEAM",
    image: eaSportsFcImg,
    thumb: eaSportsFcImg,
    developer: "EA Vancouver",
    trailerVideo: "/EA SPORTS FC 26.mp4"
  },
  {
    id: 302,
    title: "NBA 2K26",
    tagline: "Ball Over Everything.",
    description: "Command every court with ProPLAY™ technology that directly translates real NBA footage into authentic gameplay animations on PS5.",
    price: 69.99,
    platform: "PS5 / PS4",
    category: "Sports",
    rating: 4.82,
    reviews: 28900,
    badge: "PROPLAY™ EDITION",
    image: nba2k26Img,
    thumb: nba2k26Img,
    developer: "Visual Concepts",
    trailerVideo: "/NBA 2K26.mp4"
  },
  {
    id: 4,
    title: "Helldivers 2",
    tagline: "The Galaxy's Last Line of Offense.",
    description: "Enlist in the Helldivers and join the fight for freedom across a hostile galaxy.",
    price: 39.99,
    platform: "PS5",
    category: "Action/Adventure",
    rating: 4.78,
    reviews: 46300,
    badge: "BEST MULTIPLAYER",
    image: helldiversImg,
    thumb: helldiversImg,
    developer: "Arrowhead Game Studios",
    trailerVideo: "/Helldivers 2.mp4"
  },
  {
    id: 5,
    title: "Ghost of Tsushima Director's Cut",
    tagline: "Forge a new path and wage an unconventional war.",
    description: "Uncover the hidden wonders of Tsushima and Iki Island in this open-world action adventure.",
    price: 49.99,
    platform: "PS5 / PS4",
    category: "Action/Adventure",
    rating: 4.91,
    reviews: 62500,
    badge: "PS PLUS EXTRA",
    image: ghostImg,
    thumb: ghostImg,
    developer: "Sucker Punch Productions",
    trailerVideo: "/playstation-5.mp4"
  },
  {
    id: 6,
    title: "Horizon Forbidden West",
    tagline: "Rise Above Our Ruin.",
    description: "Join Aloy as she braves the Forbidden West – a majestic but dangerous frontier.",
    price: 49.99,
    platform: "PS5 / PS4",
    category: "RPG",
    rating: 4.81,
    reviews: 44100,
    badge: "COMPLETE EDITION",
    image: horizonImg,
    thumb: horizonImg,
    developer: "Guerrilla Games",
    trailerVideo: "/Horizon Forbidden West.mp4"
  },
  {
    id: 7,
    title: "Metal Gear Solid Δ: Snake Eater",
    tagline: "The origin of Naked Snake.",
    description: "Experience the legendary stealth-action masterpiece fully remade with cutting-edge graphics.",
    price: 69.99,
    platform: "PS5",
    category: "Action/Adventure",
    rating: 4.85,
    reviews: 21000,
    badge: "REMAKE",
    image: mgsDeltaImg,
    thumb: mgsDeltaImg,
    developer: "Konami",
    trailerVideo: "/Metal Gear Solid Δ Snake Eater.mp4"
  }
];

const HARDWARE_ITEMS = [
  {
    id: "hw-1",
    name: "PlayStation 5 Console",
    subtitle: "Play Has No Limits™",
    description: "Play PS5 games with the most impressive visuals, ultra-high speed SSD, and DualSense™ Wireless Controller immersion.",
    price: 499.99,
    tag: "FLAGSHIP CONSOLE",
    image: ps5Img,
    specs: ["Ultra-High Speed SSD", "Ray Tracing & 4K-TV Gaming", "DualSense™ Haptic Feedback"]
  }
];

const PS_PLUS_TIERS = [
  {
    id: "psplus-essential",
    name: "PlayStation Plus Essential",
    badge: "ESSENTIAL",
    price: 9.99,
    period: "/ month",
    borderColor: "border-slate-700",
    badgeBg: "bg-slate-200 text-slate-950",
    description: "Core benefits: online multiplayer, monthly downloadable games, and exclusive Store deals.",
    features: ["Monthly downloadable games", "Online multiplayer access", "Exclusive Store discounts", "Cloud storage"]
  },
  {
    id: "psplus-extra",
    name: "PlayStation Plus Extra",
    badge: "MOST POPULAR",
    price: 14.99,
    period: "/ month",
    borderColor: "border-[#0070d1]",
    badgeBg: "bg-[#0070d1] text-white",
    popular: true,
    description: "Get all Essential benefits plus access to the Game Catalog featuring hundreds of titles.",
    features: ["All Essential benefits", "Game Catalog (400+ titles)", "Ubisoft+ Classics", "Monthly additions"]
  },
  {
    id: "psplus-deluxe",
    name: "PlayStation Plus Deluxe",
    badge: "ULTIMATE",
    price: 17.99,
    period: "/ month",
    borderColor: "border-amber-400/60",
    badgeBg: "bg-amber-400 text-black",
    description: "Includes the Classics Catalog of iconic PS1, PS2, and PSP titles plus time-limited trials.",
    features: ["All Essential & Extra benefits", "Classics Catalog (PS1, PS2, PSP)", "Time-limited Game Trials"]
  }
];

const NAV_ITEMS = [
  { label: "Games", target: "catalog" },
  { label: "PS5", target: "hardware" },
  { label: "Services", target: "psplus" }
];

export default function App() {
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);
  const [hoveredHeroIdx, setHoveredHeroIdx] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickViewGame, setQuickViewGame] = useState(null);
  const [trailerModalGame, setTrailerModalGame] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  
  const [darkMode, setDarkMode] = useState(true);

  const [user, setUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([1]);
  const [toast, setToast] = useState(null);

  const appRef = useRef(null);
  const heroContentRef = useRef(null);
  const heroImgRef = useRef(null);

  const displayHeroIdx = hoveredHeroIdx !== null ? hoveredHeroIdx : activeHeroIdx;
  const activeHero = HERO_ITEMS[displayHeroIdx];
  const activeHardware = HARDWARE_ITEMS[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroContentRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      );
      if (heroImgRef.current) {
        gsap.fromTo(
          heroImgRef.current,
          { scale: 1.12, opacity: 0.6 },
          { scale: 1.03, opacity: 1, duration: 1.1, ease: 'power2.out' }
        );
      }
    }, appRef);
    return () => ctx.revert();
  }, [displayHeroIdx]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gsap-game-card', {
        scrollTrigger: { trigger: '#catalog', start: 'top 80%' },
        y: 40, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', clearProps: 'all'
      });
      gsap.from('.gsap-hardware-box', {
        scrollTrigger: { trigger: '#hardware', start: 'top 80%' },
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', clearProps: 'all'
      });
      gsap.from('.gsap-tier-card', {
        scrollTrigger: { trigger: '#psplus', start: 'top 80%' },
        y: 40, opacity: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out', clearProps: 'all'
      });
    }, appRef);
    return () => ctx.revert();
  }, []);

  const handleThumbnailMouseEnter = (index) => {
    setHoveredHeroIdx(index);
  };

  const handleThumbnailMouseLeave = () => {
    setHoveredHeroIdx(null);
  };

  const handleThumbnailClick = (index) => {
    setActiveHeroIdx(index);
    setHoveredHeroIdx(null);
  };

  const triggerToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3200);
  };

  const handleAddToCart = (item) => {
    if (!user) {
      triggerToast("Please sign in or sign up first to add items to cart!");
      setAuthModalOpen(true);
      return;
    }

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((i) => i.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = { ...updated[existingIndex], quantity: updated[existingIndex].quantity + 1 };
        return updated;
      }
      return [...prevCart, { id: item.id, title: item.title || item.name, price: item.price, platform: item.platform || "PS5 Digital", image: item.image, quantity: 1 }];
    });
    triggerToast(`Added "${item.title || item.name}" to PlayStation Cart`);
  };

  const updateCartQuantity = (id, delta) => {
    setCart((prev) => prev.map((item) => item.id === id ? { ...item, quantity: item.quantity + delta } : item).filter((item) => item.quantity > 0));
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleWishlist = (id, e) => {
    if (e) e.stopPropagation();
    if (!user) {
      triggerToast("Please sign in first to use your wishlist!");
      setAuthModalOpen(true);
      return;
    }
    setWishlist((prev) => {
      const exists = prev.includes(id);
      triggerToast(exists ? "Removed from Wishlist" : "Saved to Wishlist");
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!emailInput || !passwordInput) {
      triggerToast("Please fill in all fields.");
      return;
    }
    setUser({ email: emailInput });
    setAuthModalOpen(false);
    triggerToast(isSignUp ? "Account created and signed in successfully!" : "Signed in successfully!");
    setEmailInput("");
    setPasswordInput("");
  };

  const handleSignOut = () => {
    setUser(null);
    setCart([]);
    triggerToast("Signed out successfully.");
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const filteredGames = CATALOG_GAMES.filter((game) => {
    const matchesCategory = selectedCategory === "All" || game.category === selectedCategory;
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) || game.developer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div ref={appRef} className={`min-h-screen font-sans antialiased transition-colors duration-300 ${darkMode ? 'bg-[#000000] text-white selection:bg-[#0070d1] selection:text-white' : 'bg-[#f4f4f6] text-neutral-900 selection:bg-[#0070d1] selection:text-white'}`}>
      
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 border px-5 py-3.5 rounded-full shadow-2xl ${darkMode ? 'bg-[#0b0b0b] border-[#0070d1] text-white' : 'bg-white border-[#0070d1] text-neutral-900'}`}>
          <div className="w-7 h-7 rounded-full bg-[#003791] flex items-center justify-center text-white shrink-0">
            <PlayStationLogo className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* SONY TOP BAR */}
      <div className={`border-b h-9 px-4 sm:px-8 flex items-center justify-between transition-colors ${darkMode ? 'bg-[#000000] border-white/10 text-neutral-400' : 'bg-white border-neutral-200 text-neutral-600'}`}>
        <div className="text-xs">
          {user ? (
            <span className="text-sky-500 font-semibold">Welcome, {user.email}</span>
          ) : (
            <span>Welcome to PlayStation Store (Philippines)</span>
          )}
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full transition cursor-pointer ${darkMode ? 'bg-white/10 hover:bg-white/20 text-yellow-400' : 'bg-neutral-200 hover:bg-neutral-300 text-neutral-800'}`}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
          </button>
          <SonyWordmark />
        </div>
      </div>

      {/* STICKY NAVBAR */}
      <header className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors ${darkMode ? 'bg-[#0b0b0b]/95 border-white/10' : 'bg-white/95 border-neutral-200'}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div
              className="flex items-center gap-2.5 text-[#0070d1] hover:opacity-80 transition-opacity cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <PlayStationLogo className="w-9 h-9" />
              <span className={`hidden xl:inline-block font-bold text-lg ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                PlayStation<span className="text-[#0070d1]">.Store</span>
              </span>
            </div>
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.target)}
                  className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-1 cursor-pointer ${darkMode ? 'text-neutral-200 hover:text-white hover:bg-white/10' : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100'}`}
                >
                  <span>{item.label}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className={`flex items-center border rounded-full px-3.5 py-1.5 w-36 sm:w-56 transition-colors ${darkMode ? 'bg-[#161616] border-white/15 focus-within:border-[#0070d1]' : 'bg-neutral-100 border-neutral-300 focus-within:border-[#0070d1]'}`}>
              <Search className={`w-4 h-4 shrink-0 mr-2 ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Store..."
                className={`bg-transparent text-sm focus:outline-none w-full ${darkMode ? 'text-white placeholder-neutral-400' : 'text-neutral-900 placeholder-neutral-500'}`}
              />
            </div>

            {user ? (
              <button
                onClick={handleSignOut}
                className={`hidden sm:inline-flex text-xs font-bold px-4 py-2 rounded-full transition cursor-pointer ${darkMode ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-neutral-200 hover:bg-neutral-300 text-neutral-900'}`}
              >
                Sign Out
              </button>
            ) : (
              <button
                onClick={() => { setIsSignUp(false); setAuthModalOpen(true); }}
                className="hidden sm:inline-flex bg-[#0070d1] hover:bg-[#005bb5] text-white text-xs font-bold px-4 py-2 rounded-full transition shadow-lg cursor-pointer"
              >
                Sign In / Up
              </button>
            )}

            <button
              onClick={() => {
                if (!user) {
                  triggerToast("Please sign in first to view your cart!");
                  setAuthModalOpen(true);
                } else {
                  setCartOpen(true);
                }
              }}
              className={`relative p-2.5 rounded-full border transition cursor-pointer ${darkMode ? 'bg-[#161616] border-white/15 text-white hover:bg-[#222222]' : 'bg-neutral-100 border-neutral-300 text-neutral-900 hover:bg-neutral-200'}`}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#0070d1] text-white text-[11px] font-extrabold flex items-center justify-center">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <section className="relative">
        <div className="relative h-[560px] sm:h-[640px] w-full overflow-hidden bg-black">
          {hoveredHeroIdx !== null ? (
            <video
              key={activeHero.trailerVideo}
              src={activeHero.trailerVideo}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full pointer-events-none object-cover"
            />
          ) : (
            <img
              ref={heroImgRef}
              key={activeHero.id}
              src={activeHero.image}
              alt={activeHero.title}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          )}

          <div className={`absolute inset-0 bg-gradient-to-r ${darkMode ? 'from-[#000000] via-[#000000]/75' : 'from-[#111] via-[#111]/70'} to-transparent`} />
          <div className={`absolute inset-0 bg-gradient-to-t ${darkMode ? 'from-[#000000]' : 'from-[#111]'} via-transparent to-transparent`} />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 h-full flex flex-col justify-center pb-20">
            <div ref={heroContentRef} className="max-w-2xl space-y-5 text-white">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#003791]/90 border border-[#0070d1] text-white text-xs font-extrabold tracking-widest uppercase shadow-lg">
                <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                <span>{activeHero.badge}</span>
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]">
                {activeHero.title}
              </h1>
              <p className="text-lg sm:text-2xl font-semibold text-sky-300">
                {activeHero.tagline}
              </p>
              <p className="text-sm sm:text-base text-neutral-200 leading-relaxed max-w-xl">
                {activeHero.description}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={() => handleAddToCart(activeHero)}
                  className="bg-white hover:bg-neutral-200 text-black font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-full transition-all transform hover:scale-[1.03] shadow-xl cursor-pointer"
                >
                  Buy Now • ${activeHero.price.toFixed(2)}
                </button>
                <button
                  onClick={() => setTrailerModalGame(activeHero)}
                  className="bg-[#003791] hover:bg-[#0070d1] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full transition-all flex items-center gap-2 shadow-lg cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Watch Trailer</span>
                </button>
                <button
                  onClick={() => setQuickViewGame(activeHero)}
                  className="bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold text-sm sm:text-base px-5 py-3.5 rounded-full transition-all flex items-center gap-2 backdrop-blur-md cursor-pointer"
                >
                  <Info className="w-4 h-4" />
                  <span>Details</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* HERO THUMBNAIL SELECTOR */}
        <div className="relative z-20 max-w-[1440px] mx-auto px-4 sm:px-8 -mt-16 sm:-mt-20 pb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {HERO_ITEMS.map((item, index) => {
              const isSelected = index === activeHeroIdx && hoveredHeroIdx === null;
              const isHovered = index === hoveredHeroIdx;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => handleThumbnailMouseEnter(index)}
                  onMouseLeave={handleThumbnailMouseLeave}
                  onClick={() => handleThumbnailClick(index)}
                  className={`group relative rounded-2xl overflow-hidden text-left transition-all duration-300 cursor-pointer ${
                    isSelected || isHovered
                      ? "ring-2 ring-[#0070d1] ring-offset-4 ring-offset-transparent -translate-y-2 shadow-2xl"
                      : "opacity-65 hover:opacity-100 hover:-translate-y-1 border border-white/10"
                  }`}
                >
                  <div className="aspect-[16/9] w-full relative bg-neutral-900">
                    <img
                      src={item.thumb}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-bold text-white truncate">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-white/15 text-white shrink-0 ml-2">
                        {item.platform.split(" ")[0]}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CATALOG GRID */}
      <section id="catalog" className={`py-16 sm:py-20 border-t transition-colors ${darkMode ? 'bg-[#0b0b0b] border-white/10' : 'bg-white border-neutral-200'}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[#0070d1] text-xs font-extrabold uppercase tracking-[0.2em] mb-2">
                PlayStation™Store Digital & Hardware Catalog
              </p>
              <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                Consoles, Exclusives & Top Games
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {["All", "PS5 Exclusives", "Action/Adventure", "RPG", "Sports"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#0070d1] text-white shadow-[0_0_20px_rgba(0,112,209,0.5)]"
                      : darkMode
                      ? "bg-[#161616] text-neutral-300 hover:bg-[#222222] hover:text-white border border-white/10"
                      : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-neutral-900 border border-neutral-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredGames.map((game) => {
              const isWishlisted = wishlist.includes(game.id);
              return (
                <div
                  key={game.id}
                  onClick={() => setQuickViewGame(game)}
                  className={`gsap-game-card group border rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-lg ${
                    darkMode
                      ? 'bg-[#141414] border-white/10 hover:border-[#0070d1] hover:shadow-[0_10px_30px_rgba(0,112,209,0.3)]'
                      : 'bg-neutral-50 border-neutral-200 hover:border-[#0070d1] hover:shadow-xl'
                  } hover:-translate-y-1.5`}
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900">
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
                      <h3 className={`text-base font-bold transition-colors line-clamp-1 ${darkMode ? 'text-white group-hover:text-sky-300' : 'text-neutral-900 group-hover:text-[#0070d1]'}`}>
                        {game.title}
                      </h3>
                      <p className={`text-xs line-clamp-2 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>{game.description}</p>
                    </div>
                  </div>

                  <div className={`p-4 pt-3 flex items-center justify-between border-t mt-2 ${darkMode ? 'border-white/5' : 'border-neutral-200'}`}>
                    <div>
                      <span className={`text-[10px] block ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>Price</span>
                      <span className={`text-lg font-black ${darkMode ? 'text-white' : 'text-neutral-900'}`}>${game.price.toFixed(2)}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setTrailerModalGame(game);
                        }}
                        className={`p-2.5 rounded-full transition cursor-pointer ${darkMode ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-neutral-200 hover:bg-neutral-300 text-neutral-900'}`}
                        title="Watch Trailer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </button>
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
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="hardware" className={`py-20 border-t transition-colors ${darkMode ? 'bg-[#060606] border-white/10' : 'bg-neutral-100 border-neutral-200'}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#0070d1] text-xs font-extrabold uppercase tracking-[0.2em] mb-2 block">
              PlayStation Hardware Family
            </span>
            <h2 className={`text-3xl sm:text-5xl font-black tracking-tight mb-4 ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
              Next-Gen Immersion Starts Here
            </h2>
          </div>

          <div className={`gsap-hardware-box border rounded-3xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${darkMode ? 'bg-[#121215] border-white/10' : 'bg-white border-neutral-300 shadow-xl'}`}>
            <div className="space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#0070d1]/20 border border-[#0070d1]/50 text-[#0070d1] text-xs font-extrabold uppercase">
                {activeHardware.tag}
              </span>
              <h3 className={`text-3xl sm:text-4xl font-black ${darkMode ? 'text-white' : 'text-neutral-900'}`}>{activeHardware.name}</h3>
              <p className="text-sky-500 font-semibold text-lg">{activeHardware.subtitle}</p>
              <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>{activeHardware.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeHardware.specs.map((spec, i) => (
                  <div key={i} className={`border p-3 rounded-xl text-xs font-semibold ${darkMode ? 'bg-[#1a1a1e] border-white/10 text-neutral-200' : 'bg-neutral-100 border-neutral-200 text-neutral-800'}`}>
                    <Check className="w-3.5 h-3.5 text-[#0070d1] inline mr-1.5" />
                    {spec}
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleAddToCart(activeHardware)}
                className="bg-[#0070d1] hover:bg-[#005bb5] text-white font-extrabold px-8 py-3.5 rounded-full transition-all shadow-[0_0_25px_rgba(0,112,209,0.4)] cursor-pointer"
              >
                Add to Cart • ${activeHardware.price.toFixed(2)}
              </button>
            </div>
            <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden border p-4 ${darkMode ? 'bg-[#09090b] border-white/10' : 'bg-neutral-200 border-neutral-300'}`}>
              <img
                src={activeHardware.image}
                alt={activeHardware.name}
                className="w-full h-full object-cover rounded-xl shadow-2xl hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="psplus" className={`py-20 border-t transition-colors ${darkMode ? 'bg-[#000000] border-white/10' : 'bg-white border-neutral-200'}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className={`text-3xl sm:text-5xl font-black tracking-tight mb-4 ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
              Choose Your Level of Play
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PS_PLUS_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`gsap-tier-card relative border ${tier.borderColor} rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 shadow-xl ${
                  darkMode ? 'bg-[#111114]' : 'bg-neutral-50'
                } ${tier.popular ? "ring-2 ring-[#0070d1] shadow-[0_20px_50px_rgba(0,112,209,0.25)]" : ""}`}
              >
                <div>
                  <span className={`inline-block text-[10px] font-black uppercase px-3 py-1 rounded-md ${tier.badgeBg} mb-4`}>
                    {tier.badge}
                  </span>
                  <h3 className={`text-2xl font-black mb-2 ${darkMode ? 'text-white' : 'text-neutral-900'}`}>{tier.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className={`text-4xl font-black ${darkMode ? 'text-white' : 'text-neutral-900'}`}>${tier.price.toFixed(2)}</span>
                    <span className={`text-xs font-bold ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>{tier.period}</span>
                  </div>
                  <p className={`text-sm mb-6 pb-6 border-b ${darkMode ? 'text-neutral-300 border-white/10' : 'text-neutral-600 border-neutral-200'}`}>
                    {tier.description}
                  </p>
                  <div className="space-y-3 mb-8">
                    {tier.features.map((feat, fIdx) => (
                      <div key={fIdx} className={`flex items-start gap-3 text-sm ${darkMode ? 'text-neutral-200' : 'text-neutral-800'}`}>
                        <Check className="w-4 h-4 text-[#0070d1] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => handleAddToCart({ id: tier.id, title: tier.name, price: tier.price, image: HERO_ITEMS[0].thumb })}
                  className="w-full py-3.5 rounded-full font-extrabold text-sm bg-[#0070d1] hover:bg-[#005bb5] text-white transition-all cursor-pointer"
                >
                  Subscribe Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK VIEW MODAL */}
      {quickViewGame && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setQuickViewGame(null)}>
          <div className={`border rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative ${darkMode ? 'bg-[#141418] border-white/15 text-white' : 'bg-white border-neutral-300 text-neutral-900'}`} onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setQuickViewGame(null)} className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white cursor-pointer">
              <X className="w-5 h-5" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <img src={quickViewGame.image} alt={quickViewGame.title} className="w-full h-full object-cover" />
              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div>
                  <span className="bg-[#0070d1] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase">
                    {quickViewGame.platform}
                  </span>
                  <h3 className="text-2xl font-black mt-3">{quickViewGame.title}</h3>
                  <p className="text-sky-500 font-semibold text-sm mt-1">{quickViewGame.tagline}</p>
                  <p className={`text-sm mt-3 ${darkMode ? 'text-neutral-300' : 'text-neutral-600'}`}>{quickViewGame.description}</p>
                </div>
                <div className={`pt-4 border-t flex items-center justify-between ${darkMode ? 'border-white/10' : 'border-neutral-200'}`}>
                  <span className="text-2xl font-black">${quickViewGame.price.toFixed(2)}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setTrailerModalGame(quickViewGame);
                        setQuickViewGame(null);
                      }}
                      className={`font-bold px-4 py-3 rounded-full cursor-pointer flex items-center gap-1.5 text-xs ${darkMode ? 'bg-white/20 hover:bg-white/30 text-white' : 'bg-neutral-200 hover:bg-neutral-300 text-neutral-900'}`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" /> Trailer
                    </button>
                    <button
                      onClick={() => {
                        handleAddToCart(quickViewGame);
                        setQuickViewGame(null);
                      }}
                      className="bg-[#0070d1] hover:bg-[#005bb5] text-white font-extrabold px-6 py-3 rounded-full cursor-pointer text-xs"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {trailerModalGame && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setTrailerModalGame(null)}>
          <div className={`border rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative ${darkMode ? 'bg-[#141418] border-white/15 text-white' : 'bg-white border-neutral-300 text-neutral-900'}`} onClick={(e) => e.stopPropagation()}>
            <div className={`flex items-center justify-between p-4 border-b ${darkMode ? 'border-white/10' : 'border-neutral-200'}`}>
              <h3 className="font-bold text-lg">Trailer: {trailerModalGame.title}</h3>
              <button onClick={() => setTrailerModalGame(null)} className="p-2 rounded-full bg-black/60 text-white cursor-pointer hover:bg-black/80 transition">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <video
                src={trailerModalGame.trailerVideo}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setAuthModalOpen(false)}>
          <div className={`border rounded-3xl max-w-md w-full p-8 shadow-2xl relative ${darkMode ? 'bg-[#141418] border-white/15 text-white' : 'bg-white border-neutral-300 text-neutral-900'}`} onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setAuthModalOpen(false)} className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white cursor-pointer">
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-full bg-[#003791] mx-auto flex items-center justify-center mb-3">
                <PlayStationLogo className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-black">{isSignUp ? "Create PSN Account" : "Sign In to PSN"}</h3>
              <p className={`text-xs mt-1 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>Access your PlayStation Store cart, wishlist & library</p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label className={`text-xs block mb-1 font-semibold ${darkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>Email Address</label>
                <div className={`flex items-center border rounded-xl px-3 py-2.5 focus-within:border-[#0070d1] ${darkMode ? 'bg-[#1c1c22] border-white/10 text-white' : 'bg-neutral-100 border-neutral-300 text-neutral-900'}`}>
                  <Mail className="w-4 h-4 text-neutral-400 mr-2" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="player@playstation.com"
                    className="bg-transparent text-sm focus:outline-none w-full"
                  />
                </div>
              </div>

              <div>
                <label className={`text-xs block mb-1 font-semibold ${darkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>Password</label>
                <div className={`flex items-center border rounded-xl px-3 py-2.5 focus-within:border-[#0070d1] ${darkMode ? 'bg-[#1c1c22] border-white/10 text-white' : 'bg-neutral-100 border-neutral-300 text-neutral-900'}`}>
                  <Lock className="w-4 h-4 text-neutral-400 mr-2" />
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="bg-transparent text-sm focus:outline-none w-full"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0070d1] hover:bg-[#005bb5] text-white font-extrabold py-3.5 rounded-full transition shadow-lg cursor-pointer text-sm mt-2"
              >
                {isSignUp ? "Sign Up & Continue" : "Sign In"}
              </button>
            </form>

            <div className={`mt-6 text-center text-xs ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
              {isSignUp ? "Already have an account? " : "Don't have a PlayStation network account? "}
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-[#0070d1] font-bold hover:underline cursor-pointer ml-1"
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm" onClick={() => setCartOpen(false)}>
          <div className={`w-full max-w-md border-l p-6 flex flex-col justify-between ${darkMode ? 'bg-[#111114] border-white/15 text-white' : 'bg-white border-neutral-300 text-neutral-900'}`} onClick={(e) => e.stopPropagation()}>
            <div>
              <div className={`flex justify-between items-center pb-4 border-b mb-4 ${darkMode ? 'border-white/10' : 'border-neutral-200'}`}>
                <h3 className="font-black text-lg">PlayStation Cart ({totalCartItems})</h3>
                <button onClick={() => setCartOpen(false)} className="cursor-pointer"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-3 overflow-y-auto max-h-[60vh]">
                {cart.length === 0 ? (
                  <p className="text-center py-12 text-neutral-400 text-sm">Your cart is empty.</p>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className={`flex justify-between items-center p-3.5 rounded-2xl border ${darkMode ? 'bg-[#18181c] border-white/10' : 'bg-neutral-100 border-neutral-200'}`}>
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.title} className="w-12 h-12 rounded-lg object-cover" />
                        <div>
                          <h4 className="font-bold text-sm">{item.title}</h4>
                          <span className="text-xs text-[#0070d1] font-bold">${item.price.toFixed(2)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateCartQuantity(item.id, -1)} className={`p-1 rounded cursor-pointer ${darkMode ? 'bg-white/10' : 'bg-neutral-300'}`}><Minus className="w-3 h-3" /></button>
                        <span className="text-xs font-bold">{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item.id, 1)} className={`p-1 rounded cursor-pointer ${darkMode ? 'bg-white/10' : 'bg-neutral-300'}`}><Plus className="w-3 h-3" /></button>
                        <button onClick={() => removeFromCart(item.id)} className="text-neutral-500 hover:text-red-400 ml-2 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            {cart.length > 0 && (
              <div className={`border-t pt-4 space-y-4 ${darkMode ? 'border-white/10' : 'border-neutral-200'}`}>
                <div className="flex justify-between font-black text-lg">
                  <span>Total:</span>
                  <span className="text-[#0070d1]">${cartSubtotal.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => { setCart([]); setCartOpen(false); triggerToast("Checkout Complete! Thank you for your purchase."); }}
                  className="w-full bg-[#0070d1] hover:bg-[#005bb5] py-3.5 rounded-full font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer text-white"
                >
                  <CreditCard className="w-4 h-4" /> Checkout Now
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className={`border-t text-xs py-12 transition-colors ${darkMode ? 'bg-[#040405] border-white/10 text-neutral-400' : 'bg-neutral-100 border-neutral-200 text-neutral-600'}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className={`flex items-center gap-2.5 font-bold ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
            <PlayStationLogo className="w-6 h-6 text-[#0070d1]" />
            <span>PlayStation Store</span>
          </div>
          <p className="text-neutral-500">© 2026 Sony Interactive Entertainment LLC. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}