"use client";

import { useMemo, useState } from "react";
import {
  Search, Play, Plus, ChevronRight, Sparkles, Clapperboard,
  Compass, Bookmark, Download, UserRound, Crown, Menu, X,
  Info, Check, MonitorPlay
} from "lucide-react";

type Film = {
  id: number;
  title: string;
  category: string;
  year: string;
  duration: string;
  rating: string;
  description: string;
  image: string;
  tag?: string;
};

const films: Film[] = [
  {
    id: 1, title: "The Last Horizon", category: "Adventure · Drama", year: "2026",
    duration: "2h 08m", rating: "16+", tag: "FEATURED",
    description: "At the edge of a changing world, one journey becomes a test of courage, loyalty and everything worth protecting.",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1800&q=85"
  },
  {
    id: 2, title: "Midnight in Lagos", category: "Drama · Thriller", year: "2025",
    duration: "1h 52m", rating: "16+", tag: "AFRICAN STORIES",
    description: "One city. Three lives. A night that changes every story.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3, title: "Beyond the Blue", category: "Documentary", year: "2025",
    duration: "48m", rating: "PG",
    description: "A breathtaking look at the people and ecosystems protecting our oceans.",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4, title: "The Silent City", category: "Mystery · Series", year: "2026",
    duration: "8 Episodes", rating: "16+",
    description: "A detective returns home to solve the case everyone wants forgotten.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5, title: "Wild Earth", category: "Nature · Documentary", year: "2024",
    duration: "1h 14m", rating: "PG",
    description: "Discover extraordinary wildlife in some of the world's most remote places.",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6, title: "Neon Run", category: "Action · Sci-Fi", year: "2026",
    duration: "1h 46m", rating: "13+",
    description: "In a city ruled by algorithms, freedom has a price.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80"
  }
];

const genres = ["All", "Action", "Drama", "African Cinema", "Documentary", "Anime", "Thriller"];

export default function HomePage() {
  const [activeNav, setActiveNav] = useState("Home");
  const [activeGenre, setActiveGenre] = useState("All");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedFilm, setSelectedFilm] = useState<Film | null>(null);
  const [saved, setSaved] = useState<number[]>([]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showPlans, setShowPlans] = useState(false);

  const filteredFilms = useMemo(() => films.filter((film) => {
    const matchesQuery = (film.title + " " + film.category).toLowerCase().includes(query.toLowerCase());
    const matchesGenre = activeGenre === "All" || film.category.toLowerCase().includes(activeGenre.toLowerCase()) || (activeGenre === "African Cinema" && film.title.includes("Lagos"));
    return matchesQuery && matchesGenre;
  }), [query, activeGenre]);

  const toggleSaved = (id: number) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="mobile-menu icon-button" aria-label="Open navigation" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X size={21} /> : <Menu size={21} />}</button>
        <a className="brand" href="#" aria-label="Dreambox home"><span className="brand-mark">D</span><span>DREAMBOX</span></a>
        <nav className={mobileMenu ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          {[
            { label: "Home", icon: MonitorPlay },
            { label: "Explore", icon: Compass },
            { label: "Watchlist", icon: Bookmark },
            { label: "Downloads", icon: Download }
          ].map(({ label, icon: Icon }) => (
            <button key={label} className={activeNav === label ? "nav-link active" : "nav-link"} onClick={() => { setActiveNav(label); setMobileMenu(false); }}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </nav>
        <div className="top-actions">
          <button className="icon-button search-trigger" aria-label="Search titles" onClick={() => setSearchOpen(!searchOpen)}><Search size={19} /></button>
          <a className="profile-button" href="/account" aria-label="Account"><UserRound size={17} /></a>
          <button className="premium-button" onClick={() => setShowPlans(true)}><Crown size={15} /> Go Premium</button>
        </div>
      </header>

      {searchOpen && <div className="search-panel"><Search size={18} /><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search movies, series, genres..." /><button className="icon-button" onClick={() => { setSearchOpen(false); setQuery(""); }} aria-label="Close search"><X size={18} /></button></div>}

      <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(7,9,15,.98) 0%, rgba(7,9,15,.82) 34%, rgba(7,9,15,.20) 72%, rgba(7,9,15,.1) 100%), linear-gradient(0deg, #080a10 0%, transparent 34%), url("${films[0].image}")` }}>
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /> THE DREAMBOX PREMIERE</div>
          <h1>The Last<br /><em>Horizon.</em></h1>
          <div className="hero-meta"><span className="meta-pill">2026</span><span>Adventure · Drama</span><span>2h 08m</span><span className="rating-box">16+</span></div>
          <p>{films[0].description}</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => setSelectedFilm(films[0])}><Play size={17} fill="currentColor" /> Explore title</button>
            <button className="secondary-button" onClick={() => toggleSaved(1)}>{saved.includes(1) ? <Check size={17} /> : <Plus size={17} />} {saved.includes(1) ? "In watchlist" : "My watchlist"}</button>
          </div>
          <div className="hero-note"><Sparkles size={14} /> A cinematic experience, made for you</div>
        </div>
        <div className="hero-index"><span>01</span><i /> 03</div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div><span className="section-kicker">FIND YOUR NEXT STORY</span><h2>{activeNav === "Watchlist" ? "Your watchlist" : activeNav === "Downloads" ? "Your downloads" : activeNav === "Explore" ? "Explore the catalogue" : "Made for your screen"}</h2></div>
          <button className="text-link" onClick={() => { setActiveNav("Explore"); setActiveGenre("All"); }}>Explore all <ChevronRight size={16} /></button>
        </div>
        <div className="genre-row" role="group" aria-label="Filter by genre">
          {genres.map((genre) => <button key={genre} className={activeGenre === genre ? "genre-chip selected" : "genre-chip"} onClick={() => setActiveGenre(genre)}>{genre}</button>)}
        </div>
        {activeNav === "Downloads" ? (\n          <div className="empty-state"><Download size={28} /><h3>Your downloads will appear here</h3><p>Offline viewing will be enabled only for titles whose distribution rights allow downloads.</p><button className="secondary-button" onClick={() => setActiveNav("Explore")}>Explore titles</button></div>\n        ) : activeNav === "Watchlist" && saved.length === 0 ? (
          <div className="empty-state"><Bookmark size={28} /><h3>Your watchlist is waiting</h3><p>Save titles you want to come back to.</p><button className="secondary-button" onClick={() => setActiveNav("Explore")}>Discover titles</button></div>
        ) : (
          <div className="poster-grid">
            {(activeNav === "Watchlist" ? filteredFilms.filter((film) => saved.includes(film.id)) : filteredFilms).map((film) => (
              <article className="poster-card" key={film.id}>
                <button className="poster-image" onClick={() => setSelectedFilm(film)} style={{ backgroundImage: `url("${film.image}")` }} aria-label={`View ${film.title}`}>
                  <span className="poster-rating">{film.rating}</span><span className="poster-play"><Play size={18} fill="currentColor" /></span>
                </button>
                <div className="poster-info"><div><h3>{film.title}</h3><p>{film.year} <span>·</span> {film.category}</p></div><button className={saved.includes(film.id) ? "save-button saved" : "save-button"} aria-label={saved.includes(film.id) ? "Remove from watchlist" : "Add to watchlist"} onClick={() => toggleSaved(film.id)}>{saved.includes(film.id) ? <Check size={16} /> : <Plus size={16} />}</button></div>
              </article>
            ))}
          </div>
        )}
        {filteredFilms.length === 0 && <div className="empty-state"><Search size={26} /><h3>No titles found</h3><p>Try another title or genre.</p><button className="secondary-button" onClick={() => { setQuery(""); setActiveGenre("All"); }}>Clear filters</button></div>}
      </section>

      <section className="membership-banner">
        <div className="membership-icon"><Crown size={22} /></div>
        <div><span className="section-kicker">THE FULL DREAMBOX EXPERIENCE</span><h2>More stories. No interruptions.</h2><p>Upgrade to Premium for an ad-free experience and access to eligible premium titles.</p></div>
        <button className="primary-button" onClick={() => setShowPlans(true)}>View plans <ChevronRight size={16} /></button>
      </section>

      <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-mark">D</span><span>DREAMBOX</span></a><span>Stories worth staying for.</span><span>© 2026 Dreambox</span></footer>

      {selectedFilm && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedFilm(null)}><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={(e) => e.stopPropagation()} style={{ backgroundImage: `linear-gradient(0deg, #111520 0%, rgba(17,21,32,.95) 42%, rgba(17,21,32,.15) 100%), url("${selectedFilm.image}")` }}><button className="modal-close icon-button" onClick={() => setSelectedFilm(null)} aria-label="Close details"><X size={20} /></button><div className="detail-content"><span className="demo-label">DEMO CATALOGUE · NOT AVAILABLE FOR PLAYBACK</span><span className="section-kicker">{selectedFilm.category}</span><h2 id="detail-title">{selectedFilm.title}</h2><div className="hero-meta"><span>{selectedFilm.year}</span><span>{selectedFilm.duration}</span><span className="rating-box">{selectedFilm.rating}</span></div><p>{selectedFilm.description}</p><div className="hero-actions"><button className="primary-button" disabled><Play size={16} fill="currentColor" /> Playback unavailable</button><button className="secondary-button" onClick={() => toggleSaved(selectedFilm.id)}>{saved.includes(selectedFilm.id) ? <Check size={16} /> : <Plus size={16} />} Watchlist</button></div><div className="rights-note"><Info size={15} /> This is sample interface content. Films become playable only after Dreambox secures distribution rights and connects approved video assets.</div></div></section></div>}

      {showPlans && <div className="modal-backdrop" role="presentation" onClick={() => setShowPlans(false)}><section className="plans-modal" role="dialog" aria-modal="true" aria-labelledby="plans-title" onClick={(e) => e.stopPropagation()}><button className="modal-close icon-button" onClick={() => setShowPlans(false)} aria-label="Close plans"><X size={20} /></button><span className="section-kicker">CHOOSE YOUR EXPERIENCE</span><h2 id="plans-title">Your stories, your way.</h2><p className="plans-intro">Plans and prices will be configured for each supported country before launch.</p><div className="plan-options"><article className="plan-card"><span>FREE</span><h3>Free</h3><p>Explore a selected catalogue with advertising.</p><ul><li><Check size={15} /> Selected free titles</li><li><Check size={15} /> Ad-supported playback</li><li><Check size={15} /> Watchlist</li></ul><button className="secondary-button" onClick={() => setShowPlans(false)}>Continue exploring</button></article><article className="plan-card featured-plan"><span><Crown size={14} /> PREMIUM</span><h3>Premium</h3><p>More access, no interruptions.</p><ul><li><Check size={15} /> Eligible premium titles</li><li><Check size={15} /> Ad-free playback</li><li><Check size={15} /> Higher quality where available</li><li><Check size={15} /> Downloads where licensed</li></ul><button className="primary-button" onClick={() => setShowPlans(false)}>Coming soon</button></article></div><p className="fine-print">No payments are collected in this demo. Subscription checkout will be enabled after payment and entitlement services are connected.</p></section></div>}
    </main>
  );
}
