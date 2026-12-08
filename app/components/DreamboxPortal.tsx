"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search, Play, Plus, ChevronRight, Sparkles, Compass, Bookmark, Download,
  UserRound, Crown, Menu, X, Film, Settings2, ShieldCheck, LayoutDashboard,
  Tv, MonitorPlay, SlidersHorizontal, Clock3, Check, LockKeyhole, Users,
  CreditCard, BarChart3, UploadCloud, FileCheck2, AlertCircle, LogOut
} from "lucide-react";

type View = "home" | "explore" | "watchlist" | "downloads" | "profile" | "plans" | "parental" | "admin";
type Title = { id: string; title: string; kind: string; year: string; maturity: string; genre: string; image: string; summary: string; status: string };

const titles: Title[] = [
  { id:"horizon", title:"The Last Horizon", kind:"Film", year:"2026", maturity:"16+", genre:"Adventure", image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85", summary:"At the edge of a changing world, one journey becomes a test of courage, loyalty and everything worth protecting.", status:"Demo only" },
  { id:"lagos", title:"Midnight in Lagos", kind:"Film", year:"2025", maturity:"16+", genre:"African Cinema", image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85", summary:"One city. Three lives. A night that changes every story.", status:"Demo only" },
  { id:"blue", title:"Beyond the Blue", kind:"Documentary", year:"2025", maturity:"PG", genre:"Documentary", image:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85", summary:"A look at the people and ecosystems protecting our oceans.", status:"Demo only" },
  { id:"silent", title:"The Silent City", kind:"Series", year:"2026", maturity:"16+", genre:"Mystery", image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85", summary:"A detective returns home to solve the case everyone wants forgotten.", status:"Demo only" },
  { id:"earth", title:"Wild Earth", kind:"Documentary", year:"2024", maturity:"PG", genre:"Nature", image:"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85", summary:"Extraordinary wildlife in some of the world's most remote places.", status:"Demo only" },
  { id:"neon", title:"Neon Run", kind:"Film", year:"2026", maturity:"13+", genre:"Sci-Fi", image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85", summary:"In a city ruled by algorithms, freedom has a price.", status:"Demo only" }
];

const nav: { label:string; href:string; icon: typeof Film; key:View }[] = [
  { label:"Home",href:"/",icon:MonitorPlay,key:"home" },
  { label:"Explore",href:"/explore",icon:Compass,key:"explore" },
  { label:"Watchlist",href:"/watchlist",icon:Bookmark,key:"watchlist" },
  { label:"Downloads",href:"/downloads",icon:Download,key:"downloads" }
];

export function DreamboxPortal({ view, accountEmail }: { view: View; accountEmail?: string | null }) {
  const [menuOpen,setMenuOpen] = useState(false);
  const [search,setSearch] = useState("");
  const [genre,setGenre] = useState("All");
  const [saved,setSaved] = useState<string[]>([]);
  const [savedReady,setSavedReady] = useState(false);
  const [active,setActive] = useState<Title|null>(null);
  const [toast,setToast] = useState("");
  const [profileName,setProfileName] = useState("My Profile");
  const [kidsMode,setKidsMode] = useState(false);
  const [pin,setPin] = useState("");
  const [contentTitle,setContentTitle] = useState("");
  const [rightsConfirmed,setRightsConfirmed] = useState(false);

  const visible = useMemo(() => titles.filter(t => {
    const matchText = (t.title+" "+t.genre+" "+t.kind).toLowerCase().includes(search.toLowerCase());
    const matchGenre = genre==="All" || t.genre===genre || t.kind===genre;
    const matchSaved = view!=="watchlist" || saved.includes(t.id);
    return matchText && matchGenre && matchSaved;
  }),[search,genre,saved,view]);

  const toggleSaved = (id:string) => setSaved(current => current.includes(id) ? current.filter(x=>x!==id) : [...current,id]);
  const titleGrid = (items:Title[]) => <div className="db-grid">{items.map(t=><article className="db-title-card" key={t.id}><button className="db-poster" onClick={()=>setActive(t)} style={{backgroundImage:`linear-gradient(0deg,#070a12aa,transparent 60%),url("${t.image}")`}} aria-label={`Open ${t.title}`}><span className="db-maturity">{t.maturity}</span><span className="db-play"><Play size={18} fill="currentColor"/></span></button><div className="db-title-meta"><div><h3>{t.title}</h3><p>{t.year} · {t.kind} · {t.genre}</p></div><button className={saved.includes(t.id)?"db-round saved":"db-round"} onClick={()=>toggleSaved(t.id)} aria-label="Toggle watchlist">{saved.includes(t.id)?<Check size={16}/>:<Plus size={16}/>}</button></div></article>)}</div>;

  const heading = ({home:"Welcome to Dreambox",explore:"Explore stories",watchlist:"Your watchlist",downloads:"Your downloads",profile:"Your profile",plans:"Choose your experience",parental:"Family & parental controls",admin:"Dreambox Studio"} as Record<View,string>)[view];

  return <main className="db-app">
    <aside className={menuOpen?"db-sidebar open":"db-sidebar"}>
      <Link className="db-logo" href="/"><span className="db-logo-mark">D</span><span>DREAMBOX</span></Link>
      <div className="db-nav-label">DISCOVER</div>
      {nav.map(n=><Link key={n.key} className={view===n.key?"db-nav active":"db-nav"} href={n.href}><n.icon size={17}/>{n.label}</Link>)}
      <div className="db-nav-label db-spaced">YOUR ACCOUNT</div>
      <Link className={view==="profile"?"db-nav active":"db-nav"} href="/profile"><UserRound size={17}/>Profile</Link>
      <Link className={view==="plans"?"db-nav active":"db-nav"} href="/plans"><Crown size={17}/>Membership</Link>
      <Link className={view==="parental"?"db-nav active":"db-nav"} href="/parental-controls"><ShieldCheck size={17}/>Parental controls</Link>
      <div className="db-sidebar-bottom"><div className="db-premium-mini"><Crown size={18}/><strong>Dreambox Premium</strong><p>Ad-free viewing and eligible premium titles.</p><Link href="/plans">View plans <ChevronRight size={14}/></Link></div><Link className="db-nav" href="/account"><LogOut size={17}/>Sign in / account</Link></div>
    </aside>
    {menuOpen&&<button className="db-mobile-scrim" aria-label="Close menu" onClick={()=>setMenuOpen(false)}/>}
    <section className="db-main">
      <header className="db-topbar"><button className="db-mobile-menu" aria-label="Open menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button><div className="db-breadcrumb">DREAMBOX <span>/</span> {heading.toUpperCase()}</div><div className="db-top-actions"><label className="db-search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search titles, genres..."/></label><Link href="/profile" className="db-avatar" aria-label="Profile"><UserRound size={17}/></Link></div></header>
      <div className="db-page">
        <div className="db-page-heading"><div><span className="db-eyebrow">{view==="admin"?"CONTENT OPERATIONS":"YOUR CINEMATIC SPACE"}</span><h1>{heading}</h1></div>{view==="admin"?<span className="db-preview-pill">ADMIN UI PREVIEW</span>:view==="home"?<Link className="db-premium-cta" href="/plans"><Crown size={15}/> Explore Premium</Link>:null}</div>

        {view==="home"&&<>
          <section className="db-hero" style={{backgroundImage:`linear-gradient(90deg,#080a10 0%,#080a10dc 38%,#080a1030 100%),linear-gradient(0deg,#080a10,transparent 55%),url("${titles[0].image}")`}}><div className="db-hero-copy"><span className="db-eyebrow">THE DREAMBOX PREMIERE · DEMO TITLE</span><h2>The Last<br/><em>Horizon.</em></h2><p>{titles[0].summary}</p><div className="db-hero-buttons"><button className="db-primary" onClick={()=>setActive(titles[0])}><Play size={16} fill="currentColor"/> View title</button><button className="db-secondary" onClick={()=>toggleSaved("horizon")}>{saved.includes("horizon")?<Check size={16}/>:<Plus size={16}/>} Watchlist</button></div></div></section>
          <section className="db-section"><div className="db-section-title"><div><span className="db-eyebrow">HAND-PICKED FOR DISCOVERY</span><h2>Explore the catalogue</h2></div><Link href="/explore">See all <ChevronRight size={15}/></Link></div>{titleGrid(titles.slice(1,5))}</section>
          <section className="db-feature-strip"><div className="db-feature-icon"><Sparkles/></div><div><span className="db-eyebrow">MADE AROUND YOUR TASTE</span><h3>Find your next favourite story.</h3><p>Personal recommendations will improve as you watch and save titles.</p></div><span className="db-coming">RECOMMENDATIONS · PLANNED</span></section>
        </>}

        {(view==="explore"||view==="watchlist")&&<><div className="db-filter-bar"><div className="db-filter-chips">{["All","Film","Series","Documentary","African Cinema","Adventure","Mystery"].map(g=><button key={g} className={genre===g?"selected":""} onClick={()=>setGenre(g)}>{g}</button>)}</div><span><SlidersHorizontal size={14}/> {visible.length} titles</span></div>{visible.length?titleGrid(visible):<div className="db-empty"><Bookmark size={28}/><h3>{view==="watchlist"?"Your watchlist is empty":"No matching titles"}</h3><p>{view==="watchlist"?"Save titles from Explore and they will appear here.":"Try a different search or filter."}</p><Link className="db-secondary" href="/explore">Explore titles</Link></div>}</>}

        {view==="downloads"&&<div className="db-empty large"><Download size={30}/><h3>No offline titles yet</h3><p>Downloads will appear here when an eligible title is available and offline rights have been confirmed for your territory and plan.</p><span className="db-preview-pill">OFFLINE PLAYBACK NOT CONNECTED</span></div>}

        {view==="profile"&&<div className="db-profile-layout"><section className="db-profile-card"><div className="db-cover"/><div className="db-profile-details"><div className="db-avatar large"><UserRound size={28}/></div><div><h2>{profileName}</h2><p>{accountEmail ? accountEmail : "Dreambox member · Preview profile"}</p></div><button className="db-secondary" onClick={()=>setToast("Profile editing will save once account services are connected.")}>Edit profile</button></div><div className="db-profile-stats"><div><strong>0</strong><span>Watch hours</span></div><div><strong>{saved.length}</strong><span>Watchlist</span></div><div><strong>1</strong><span>Profile</span></div></div></section><section className="db-panel"><h3>Profiles</h3><p>Separate viewing histories and age settings for each person using your account.</p><div className="db-profile-switch"><div className="db-avatar"><UserRound size={16}/></div><input value={profileName} onChange={e=>setProfileName(e.target.value)} aria-label="Profile name"/><span className="db-preview-pill">ACTIVE</span></div><button className="db-secondary" onClick={()=>setToast("Additional profiles will be enabled with the account backend.")}>＋ Add profile</button></section><section className="db-panel"><h3>Account settings</h3><Link href="/account">Sign in and security <ChevronRight size={15}/></Link><Link href="/plans">Membership and billing <ChevronRight size={15}/></Link><Link href="/parental-controls">Parental controls <ChevronRight size={15}/></Link>{accountEmail && <form action="/account/signout" method="post"><button className="db-secondary" type="submit">Sign out</button></form>}</section></div>}

        {view==="plans"&&<><p className="db-page-intro">Simple membership options. Final prices will be configured by country and displayed in your local currency before checkout is enabled.</p><div className="db-plan-grid"><article className="db-plan"><span className="db-eyebrow">START HERE</span><h2>Free</h2><p>Discover a selected catalogue with advertising on eligible titles.</p><ul><li><Check/> Selected free catalogue</li><li><Check/> Ad-supported playback</li><li><Check/> Personal watchlist</li><li><Check/> Standard quality where available</li></ul><button className="db-secondary" onClick={()=>setToast("You can explore the demo catalogue without a subscription.")}>Continue with Free</button></article><article className="db-plan featured"><span className="db-eyebrow"><Crown size={14}/> FULL EXPERIENCE</span><h2>Premium</h2><p>Enjoy eligible premium titles without advertising interruptions.</p><ul><li><Check/> Premium catalogue access</li><li><Check/> Ad-free playback</li><li><Check/> Higher quality where available</li><li><Check/> Offline downloads where licensed</li><li><Check/> Monthly or annual options</li></ul><button className="db-primary" onClick={()=>setToast("Checkout is not enabled. No payment will be collected.")}>Premium · Coming soon</button></article></div><p className="db-disclaimer"><LockKeyhole size={14}/> No payments are collected in this preview. Payment checkout requires verified provider integration and entitlement tests.</p></>}

        {view==="parental"&&<div className="db-settings-layout"><section className="db-panel"><div className="db-panel-heading"><ShieldCheck/><div><h3>Viewing restrictions</h3><p>Choose the maturity level allowed on this profile.</p></div></div><label className="db-setting-row"><span><strong>Kids mode</strong><small>Restrict this profile to age-appropriate catalogue entries.</small></span><input type="checkbox" checked={kidsMode} onChange={e=>setKidsMode(e.target.checked)}/></label><label className="db-field">Maximum maturity rating<select><option>All ratings</option><option>PG</option><option>13+</option><option>16+</option></select></label><label className="db-field">Parental PIN<input type="password" value={pin} onChange={e=>setPin(e.target.value)} placeholder="Set a 4–6 digit PIN" maxLength={6}/></label><button className="db-primary" onClick={()=>setToast("Settings are preview-only until secure profile storage is connected.")}>Save preview settings</button></section><section className="db-panel"><h3>Protection notes</h3><p>Production controls will enforce restrictions on the server, not just hide titles in the interface. PINs will be securely hashed and sensitive changes will require re-authentication.</p><div className="db-info-row"><ShieldCheck/><span>Profile-level maturity rules</span></div><div className="db-info-row"><LockKeyhole/><span>Secure PIN verification</span></div><div className="db-info-row"><Users/><span>Separate child and adult profiles</span></div></section></div>}

        {view==="admin"&&<><div className="db-admin-stats"><div><Film/><span>Catalogue records</span><strong>6 demo</strong></div><div><FileCheck2/><span>Rights cleared</span><strong>0</strong></div><div><Users/><span>Active members</span><strong>Not connected</strong></div><div><BarChart3/><span>Playback reports</span><strong>Not connected</strong></div></div><div className="db-admin-layout"><section className="db-panel"><div className="db-panel-heading"><UploadCloud/><div><h3>Add catalogue title</h3><p>Every playable title needs verified rights metadata.</p></div></div><label className="db-field">Title name<input value={contentTitle} onChange={e=>setContentTitle(e.target.value)} placeholder="Enter title name"/></label><label className="db-field">Content type<select><option>Film</option><option>Series</option><option>Documentary</option><option>Anime</option><option>Live channel</option></select></label><label className="db-field">Rights territories<input placeholder="e.g. Nigeria, Ghana"/></label><label className="db-field">Licence window<input placeholder="Start date – End date"/></label><label className="db-field">Entitlement<select><option>Free with ads</option><option>Premium</option><option>Rental</option></select></label><label className="db-setting-row"><span><strong>Rights documents verified</strong><small>Confirm that distribution permission is documented.</small></span><input type="checkbox" checked={rightsConfirmed} onChange={e=>setRightsConfirmed(e.target.checked)}/></label><button className="db-primary" onClick={()=>setToast(!contentTitle.trim()||!rightsConfirmed?"Enter a title and confirm rights documentation first.":"This preview does not publish records. Connect the protected admin API to save catalogue metadata.")}>Save catalogue draft</button></section><section className="db-panel"><h3>Operations checklist</h3>{["Content ownership and licence contracts","Territory and availability windows","Advertising and rental permissions","Approved video asset and subtitle tracks","Age rating and parental metadata","Playback authorization and audit logs"].map(s=><div className="db-check-row" key={s}><AlertCircle size={16}/>{s}</div>)}<div className="db-rights-warning"><LockKeyhole size={16}/> Admin access must be enforced server-side with role-based permissions and audit logging.</div></section></div></>}
      </div>
      <footer className="db-footer"><span>© 2026 Dreambox</span><span>Stories worth staying for.</span><span>Preview build · No licensed playback</span></footer>
    </section>
    {active&&<div className="db-modal-backdrop" onClick={()=>setActive(null)}><section className="db-detail-modal" role="dialog" aria-modal="true" aria-labelledby="db-detail-title" onClick={e=>e.stopPropagation()} style={{backgroundImage:`linear-gradient(0deg,#111722 0%,#111722ee 43%,#11172210 100%),url("${active.image}")`}}><button className="db-modal-close" onClick={()=>setActive(null)} aria-label="Close"><X/></button><span className="db-preview-pill">DEMO CATALOGUE · NOT PLAYABLE</span><span className="db-eyebrow">{active.genre} · {active.year}</span><h2 id="db-detail-title">{active.title}</h2><p>{active.summary}</p><div className="db-hero-buttons"><Link className="db-secondary" href={`/player/${active.id}`}><Play size={16}/> Open player preview</Link><button className="db-secondary" onClick={()=>toggleSaved(active.id)}>{saved.includes(active.id)?<Check size={16}/>:<Plus size={16}/>} Watchlist</button></div><div className="db-detail-note"><LockKeyhole size={15}/> Playback will be enabled only after title rights, territory, plan entitlement and approved video delivery are verified.</div></section></div>}
    {toast&&<div className="db-toast" role="status">{toast}<button onClick={()=>setToast("")} aria-label="Dismiss"><X size={14}/></button></div>}
  </main>;
}
