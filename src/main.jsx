import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Menu, X, ChevronRight, Disc3, Layers3, Wrench, ShieldCheck, Plus, Pencil, Trash2, ExternalLink, Instagram, MessageCircle, Search, SlidersHorizontal, Check, Copy } from 'lucide-react';
import './styles.css';

// Add your Discord invite here when you're ready.
// Example: https://discord.gg/your-invite
const DISCORD_INVITE = 'https://discord.gg/rmZTwzxtbm';
const STORAGE_KEY = 'korvex-products-v1';

const starterProducts = [
  { id: 'kx-001', name: 'Factory Graphics Swap', category: 'SWAP', price: 5, description: 'A clean graphics swap for your MX Bikes setup. Send your bike and graphics references through Discord.', status: 'Available', featured: true, image: '' },
  { id: 'kx-002', name: 'Custom Graphics Swap', category: 'CUSTOM', price: 10, description: 'A personalized graphics swap built around your requested colors, style and references.', status: 'Available', featured: true, image: '' },
  { id: 'kx-003', name: 'Full Custom Model', category: 'FULL CUSTOM', price: 15, description: 'A full custom model project. Final pricing depends on scope and requested details.', status: 'Request', featured: true, image: '' }
];

function loadProducts() {
  try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); return Array.isArray(saved) ? saved : starterProducts; }
  catch { return starterProducts; }
}
function App() {
  const [products, setProducts] = useState(loadProducts);
  const [active, setActive] = useState('ALL');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [admin, setAdmin] = useState(false);
  const [editing, setEditing] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({ name: '', type: 'Graphics swap', details: '' });

  const save = (next) => { setProducts(next); localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); };
  const categories = ['ALL', 'SWAP', 'CUSTOM', 'FULL CUSTOM'];
  const visible = useMemo(() => products.filter(p => (active === 'ALL' || p.category === active) && (p.name + ' ' + p.description).toLowerCase().includes(search.toLowerCase())), [products, active, search]);
  const discordReady = Boolean(DISCORD_INVITE);
  const discord = () => discordReady ? window.open(DISCORD_INVITE, '_blank', 'noopener,noreferrer') : setToast('Add your Discord invite in src/main.jsx to activate this link.');
  const notify = (s) => { setToast(s); window.setTimeout(() => setToast(''), 2800); };
  const startEdit = (p = null) => { setEditing(p || { id: crypto.randomUUID(), name: '', category: 'SWAP', price: 5, description: '', status: 'Available', featured: false, image: '' }); };
  const saveEdit = () => {
    if (!editing.name.trim()) return notify('Enter a product name first.');
    const next = products.some(p => p.id === editing.id) ? products.map(p => p.id === editing.id ? editing : p) : [...products, editing];
    save(next); setEditing(null); notify('Product saved on this browser.');
  };
  const deleteProduct = (id) => { if (confirm('Delete this product?')) { save(products.filter(p => p.id !== id)); setSelected(null); notify('Product deleted.'); } };
  const submitRequest = (e) => {
    e.preventDefault();
    const msg = `Hi Korvex Model Co.! I'd like to request a custom order.\nName: ${form.name}\nType: ${form.type}\nDetails: ${form.details}`;
    if (!discordReady) { navigator.clipboard?.writeText(msg); notify('Request copied. Add your Discord invite to send it.'); return; }
    window.open(DISCORD_INVITE, '_blank', 'noopener,noreferrer');
    navigator.clipboard?.writeText(msg); notify('Request copied — paste it into Discord.');
  };
  const money = (p) => p.category === 'FULL CUSTOM' ? `$${p.price}+` : `$${p.price}`;
  return <div className="app">
    <div className="topline"><span>MX BIKES MODEL DESIGN & CUSTOM WORK</span><span className="top-right"><i/> ACCEPTING PROJECT REQUESTS</span></div>
    <header className="header">
      <a className="brand" href="#home" aria-label="Korvex home"><span className="brand-mark">K</span><span><b>KORVEX</b><small>MODEL CO.</small></span></a>
      <nav className={mobileMenu ? 'nav open' : 'nav'}>
        <a href="#shop" onClick={() => setMobileMenu(false)}>MODEL SHOP</a><a href="#services" onClick={() => setMobileMenu(false)}>SERVICES</a><a href="#custom" onClick={() => setMobileMenu(false)}>CUSTOM REQUEST</a>
      </nav>
      <div className="header-actions"><button className="discord-btn" onClick={discord}><MessageCircle size={15}/> DISCORD <ArrowUpRight size={14}/></button><button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X/> : <Menu/>}</button></div>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="hero-glow"/><div className="hero-copy"><div className="eyebrow"><span/> INDEPENDENT MX BIKES MODEL WORKSHOP</div>
          <h1>BUILT TO<br/><em>STAND OUT.</em></h1>
          <p className="hero-desc">Custom MX Bikes models, graphics swaps and one-off builds. Designed with purpose. Made for your setup.</p>
          <div className="hero-buttons"><a className="primary-btn" href="#shop">EXPLORE THE SHOP <ArrowUpRight size={17}/></a><a className="text-btn" href="#custom">REQUEST CUSTOM WORK <ChevronRight size={16}/></a></div>
          <div className="hero-stats"><div><b>01</b><span>MODEL SWAPS</span></div><div><b>02</b><span>CUSTOM WORK</span></div><div><b>03</b><span>FULL BUILDS</span></div></div>
        </div>
        <div className="hero-art"><div className="art-grid"/><div className="art-ring ring-one"/><div className="art-ring ring-two"/><div className="art-label label-top">KMC / MXB <span>EST. 2026</span></div><div className="bike-placeholder"><Disc3 size={84} strokeWidth={0.7}/><span>YOUR NEXT<br/>BUILD STARTS HERE</span></div><div className="art-label label-bottom"><span>MODEL DEVELOPMENT</span> <b>/// 001</b></div><div className="vertical-note">KORVEX MODEL CO. — MX BIKES</div></div>
      </section>
      <section className="ticker"><div>MODEL SWAPS <b>✳</b> CUSTOM GRAPHICS <b>✳</b> FULL CUSTOM BUILDS <b>✳</b> MX BIKES <b>✳</b> MODEL SWAPS <b>✳</b> CUSTOM GRAPHICS <b>✳</b></div></section>
      <section className="section shop-section" id="shop">
        <div className="section-head"><div><div className="eyebrow">THE KORVEX CATALOG / 001</div><h2>MODEL <em>SHOP.</em></h2><p>Browse current services and available model work.</p></div><div className="catalog-count"><b>{String(visible.length).padStart(2,'0')}</b><span>LISTED<br/>ITEMS</span></div></div>
        <div className="shop-tools"><div className="filters">{categories.map(c => <button key={c} className={active===c?'filter active':'filter'} onClick={() => setActive(c)}>{c}</button>)}</div><label className="search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search catalog"/></label></div>
        <div className="product-grid">{visible.map((p,i)=><article className="product-card" key={p.id} onClick={()=>setSelected(p)}><div className="product-visual">{p.image ? <img src={p.image} alt={p.name}/> : <div className="visual-placeholder"><span className="visual-index">KMC / {String(i+1).padStart(2,'0')}</span><Layers3 size={54} strokeWidth={0.8}/><strong>{p.category}</strong><span className="visual-lines"/></div>}<span className="product-tag">{p.status}</span><button className="quick-view" aria-label={'View '+p.name}><ArrowUpRight/></button></div><div className="product-info"><div><span className="product-category">{p.category}</span><h3>{p.name}</h3></div><b className="price">{money(p)}</b></div><div className="product-foot"><span>VIEW DETAILS</span><ArrowUpRight size={15}/></div></article>)}
          {visible.length===0 && <div className="empty">No catalog items match that search.</div>}</div>
      </section>
      <section className="services-section" id="services"><div className="section"><div className="eyebrow">WHAT WE DO / 002</div><h2>THE WORK.<br/><em>THE DETAIL.</em></h2><div className="service-grid"><div className="service"><span className="service-num">01 / SWAPS</span><Layers3/><h3>MODEL SWAPS</h3><p>Bring a fresh look to your existing MX Bikes setup.</p><b>$5</b></div><div className="service featured-service"><span className="service-num">02 / CUSTOM</span><Wrench/><h3>CUSTOM SWAPS</h3><p>Personalized graphics and details based on your direction.</p><b>$10</b></div><div className="service"><span className="service-num">03 / FULL BUILDS</span><ShieldCheck/><h3>FULL CUSTOM</h3><p>Custom model projects with pricing based on the scope.</p><b>$15+</b></div></div></div></section>
      <section className="custom-section section" id="custom"><div className="custom-copy"><div className="eyebrow">HAVE SOMETHING IN MIND? / 003</div><h2>MAKE IT<br/><em>YOUR OWN.</em></h2><p>Tell us what you're looking to build. Share the details and references, then continue the conversation through Discord.</p><div className="custom-note"><span>01</span> SEND YOUR REQUEST <span className="line"/> <span>02</span> DISCUSS DETAILS <span className="line"/> <span>03</span> GET BUILDING</div></div>
        <form className="request-form" onSubmit={submitRequest}><div className="form-title"><span>PROJECT INTAKE</span><b>KMC / REQUEST</b></div><label>Your name / username<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label>What are you looking for?<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>Graphics swap</option><option>Custom graphics swap</option><option>Full custom model</option><option>Other MX Bikes work</option></select></label><label>Project details<textarea required rows="4" value={form.details} onChange={e=>setForm({...form,details:e.target.value})} placeholder="Describe your idea, colors, model and references..."/></label><button className="primary-btn submit-btn" type="submit">PREPARE DISCORD REQUEST <ArrowUpRight size={17}/></button><small className="form-hint">No payment is collected on this website. Orders are handled through Discord.</small></form>
      </section>
      <section className="cta"><div className="cta-mark">K</div><div><div className="eyebrow">THE NEXT BUILD STARTS HERE</div><h2>LET'S GET TO <em>WORK.</em></h2></div><button className="primary-btn" onClick={discord}>JOIN THE DISCORD <ArrowUpRight size={17}/></button></section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">K</span><span><b>KORVEX</b><small>MODEL CO.</small></span></a><span>INDEPENDENT MX BIKES MODEL WORKSHOP</span><span>© 2026 KORVEX MODEL CO.</span><button className="admin-link" onClick={()=>setAdmin(true)}>ADMIN ACCESS</button></footer>
    {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="product-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X/></button><div className="modal-visual">{selected.image?<img src={selected.image} alt={selected.name}/>:<div className="visual-placeholder"><Layers3 size={64}/><strong>{selected.category}</strong></div>}</div><div className="modal-content"><span className="product-category">{selected.category} / KORVEX CATALOG</span><h2>{selected.name}</h2><div className="modal-price">{money(selected)}</div><p>{selected.description}</p><button className="primary-btn" onClick={()=>{setSelected(null);discord()}}>ORDER THROUGH DISCORD <ArrowUpRight size={17}/></button><small>Orders and final details are handled through Discord.</small></div></div></div>}
    {admin && <div className="modal-backdrop" onClick={()=>setAdmin(false)}><div className="admin-panel" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setAdmin(false)}><X/></button><div className="eyebrow">KORVEX / CONTROL ROOM</div><h2>CATALOG <em>MANAGER.</em></h2><p className="admin-warning">Demo admin: changes are saved in this browser only. Add server authentication and a database before public multi-user administration.</p><button className="primary-btn" onClick={()=>startEdit()}><Plus size={16}/> ADD PRODUCT</button><div className="admin-list">{products.map(p=><div className="admin-row" key={p.id}><div><b>{p.name}</b><small>{p.category} · {money(p)}</small></div><button onClick={()=>startEdit(p)}><Pencil size={16}/></button><button onClick={()=>deleteProduct(p.id)}><Trash2 size={16}/></button></div>)}</div>{editing && <div className="edit-form"><h3>{products.some(p=>p.id===editing.id)?'EDIT PRODUCT':'NEW PRODUCT'}</h3><label>Name<input value={editing.name} onChange={e=>setEditing({...editing,name:e.target.value})}/></label><label>Category<select value={editing.category} onChange={e=>setEditing({...editing,category:e.target.value})}>{['SWAP','CUSTOM','FULL CUSTOM'].map(x=><option>{x}</option>)}</select></label><label>Price (USD)<input type="number" min="0" value={editing.price} onChange={e=>setEditing({...editing,price:Number(e.target.value)})}/></label><label>Description<textarea value={editing.description} onChange={e=>setEditing({...editing,description:e.target.value})}/></label><label>Image URL (optional)<input value={editing.image} onChange={e=>setEditing({...editing,image:e.target.value})} placeholder="https://..."/></label><div className="edit-actions"><button className="primary-btn" onClick={saveEdit}>SAVE PRODUCT</button><button className="text-btn" onClick={()=>setEditing(null)}>CANCEL</button></div></div>}</div></div>}
    {toast && <div className="toast">{toast}</div>}
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
