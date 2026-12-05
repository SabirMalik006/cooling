import { useEffect, useMemo, useState } from 'react';
import {
  Activity, AirVent, ArrowUpRight, Bell, Check, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, Cloud, FileText, LayoutDashboard, MapPin, Menu, MessageSquareQuote,
  Plus, Search, Settings, ShieldCheck, Snowflake, Sparkles, Trash2, Wrench, X,
} from 'lucide-react';
import { services as initialServices } from '../data/services';
import { testimonials as initialReviews } from '../data/testimonials';
import { serviceAreas as initialAreas } from '../data/serviceAreas';
import { siteConfig as initialSettings } from '../data/siteConfig';
import isoLogo from '../assets/iso-mechanical-logo.jpg';
import '../styles/admin.css';

const STORE = 'iso-admin-content-v1';
const starter = {
  services: initialServices,
  reviews: initialReviews,
  areas: initialAreas,
  settings: initialSettings,
  pages: [
    { id: 'home', name: 'Home page', path: '/', description: 'Hero, services, coverage and partners', status: 'Published', updated: 'Just now' },
    { id: 'about', name: 'About us', path: '/about', description: 'Company story and why choose us', status: 'Published', updated: 'Just now' },
    { id: 'contact', name: 'Contact us', path: '/contact-us', description: 'Service request form and contact details', status: 'Published', updated: 'Just now' },
    { id: 'service-areas', name: 'Service areas', path: '/service-areas', description: 'Coverage regions and community list', status: 'Published', updated: 'Just now' },
  ],
};
const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'pages', label: 'Pages', icon: FileText, count: '04' },
  { id: 'services', label: 'Services', icon: Wrench },
  { id: 'reviews', label: 'Reviews', icon: MessageSquareQuote },
  { id: 'areas', label: 'Service areas', icon: MapPin },
  { id: 'settings', label: 'Site settings', icon: Settings },
];
const titleMap = Object.fromEntries(navItems.map((item) => [item.id, item.label]));

function useAdminData() {
  const [data, setData] = useState(starter);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORE));
      if (stored) setData({ ...starter, ...stored });
    } catch { /* Ignore malformed local drafts and load the site defaults. */ }
  }, []);
  useEffect(() => {
    localStorage.setItem(STORE, JSON.stringify(data));
    setSaved(true);
    const timer = window.setTimeout(() => setSaved(false), 1700);
    return () => window.clearTimeout(timer);
  }, [data]);
  return [data, setData, saved];
}

function Field({ label, value, onChange, multiline = false, type = 'text', placeholder }) {
  const Control = multiline ? 'textarea' : 'input';
  return <label className="admin-field"><span>{label}</span><Control type={multiline ? undefined : type} value={value ?? ''} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} rows={multiline ? 3 : undefined} /></label>;
}

function Toggle({ checked, onChange, label }) {
  return <button type="button" className={`admin-toggle ${checked ? 'is-on' : ''}`} role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}><span /></button>;
}

function ServiceImageUpload({ value, onChange, onError }) {
  const handleFile = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) { onError('Choose an image file to upload'); return; }
    if (file.size > 12 * 1024 * 1024) { onError('Image must be smaller than 12 MB'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const scale = Math.min(1, 1200 / image.width, 900 / image.height);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        const context = canvas.getContext('2d');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        onChange(canvas.toDataURL('image/jpeg', 0.8));
      };
      image.onerror = () => onError('This image could not be opened');
      image.src = reader.result;
    };
    reader.onerror = () => onError('This image could not be read');
    reader.readAsDataURL(file);
  };
  return <div className="admin-field"><span>Service image</span><div className={`image-upload ${value ? 'has-image' : ''}`}>
    {value ? <><img src={value} alt="Service preview" /><div className="image-upload-actions"><label className="admin-secondary-button image-upload-button">Replace image<input type="file" accept="image/*" onChange={handleFile} /></label><button className="image-remove-button" type="button" onClick={() => onChange('')}>Remove</button></div></> : <label className="image-upload-empty"><span className="image-upload-icon"><Plus size={17} /></span><strong>Upload a service image</strong><small>JPG, PNG or WebP · optimized for browser storage</small><input type="file" accept="image/*" onChange={handleFile} /></label>}
  </div></div>;
}

function EmptyState({ label }) {
  return <div className="admin-empty"><Sparkles size={24} /><strong>Nothing here yet</strong><span>Add your first {label.toLowerCase()} to get started.</span></div>;
}

export default function AdminPage() {
  const [data, setData, saved] = useAdminData();
  const [section, setSection] = useState('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const [editing, setEditing] = useState(null);
  const [editor, setEditor] = useState({});
  const activeItem = navItems.find((item) => item.id === section);
  const list = section === 'services' ? data.services : section === 'reviews' ? data.reviews : data.areas;
  const filtered = useMemo(() => Array.isArray(list) ? list.filter((item) => String(item.label || item.name || item.author || item).toLowerCase().includes(query.toLowerCase())) : [], [list, query]);
  const update = (key, value) => setData((current) => ({ ...current, [key]: value }));
  const flash = (message) => { setNotice(message); window.setTimeout(() => setNotice(''), 2300); };
  const openEditor = (kind, item = null) => {
    setEditing({ kind, id: item?.id ?? null });
    setEditor(item ? { ...item } : kind === 'services' ? { label: '', shortLabel: '', summary: '', tone: 'systems', enabled: true, verified: false, icon: 'Wrench', image: 'systems' } : { quote: '', author: '', meta: '', placeholder: false });
  };
  const saveEditor = () => {
    const key = editing.kind;
    if (key === 'areas') {
      const value = editor.name?.trim(); if (!value) return;
      const areas = data.areas.slice(); if (editing.id !== null) areas[editing.id] = value; else if (!areas.includes(value)) areas.push(value); update('areas', areas);
    } else {
      const rows = data[key].slice();
      if (editing.id) { const index = rows.findIndex((row) => row.id === editing.id); if (index >= 0) rows[index] = { ...rows[index], ...editor }; }
      else rows.unshift({ ...editor, id: `${key}-${Date.now()}` });
      update(key, rows);
    }
    setEditing(null); flash('Changes saved');
  };
  const removeItem = (kind, id) => {
    if (kind === 'areas') update('areas', data.areas.filter((_, index) => index !== id));
    else update(kind, data[kind].filter((item) => item.id !== id));
    flash('Item removed');
  };

  const renderList = () => {
    const isArea = section === 'areas';
    if (!filtered.length) return <EmptyState label={titleMap[section]} />;
    return <div className="admin-list">
      {filtered.map((item) => {
        const id = isArea ? data.areas.indexOf(item) : item.id;
        const name = isArea ? item : item.label || item.author || 'Untitled';
        const detail = section === 'services' ? item.summary : section === 'reviews' ? item.quote : 'Community · Maryland';
        return <article className="admin-row" key={id}>
          <div className={`admin-row-icon ${section}`}>
            {section === 'services' && item.imageAsset ? <img src={item.imageAsset} alt="" /> : section === 'services' ? <AirVent size={18} /> : section === 'reviews' ? <MessageSquareQuote size={18} /> : <MapPin size={18} />}
          </div>
          <div className="admin-row-copy"><div className="admin-row-title">{name}<span className={`admin-pill ${item.enabled === false || item.placeholder ? 'muted' : 'green'}`}>{item.enabled === false ? 'Hidden' : item.placeholder ? 'Draft' : 'Active'}</span></div><p>{detail}</p></div>
          <div className="admin-row-actions">
            <button className="admin-text-button" onClick={() => openEditor(section, isArea ? { name: item, id } : item)}>Edit <ArrowUpRight size={14} /></button>
            <button className="admin-icon-button danger" aria-label={`Delete ${name}`} onClick={() => removeItem(section, id)}><Trash2 size={16} /></button>
          </div>
        </article>;
      })}
    </div>;
  };

  return <div className={`admin-app ${collapsed ? 'sidebar-collapsed' : ''}`}>
    {mobileOpen && <button className="admin-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
    <aside className={`admin-sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      <a className="admin-brand" href="/" aria-label="ISO home"><img className="admin-brand-logo" src={isoLogo} alt="" /><span className="admin-brand-copy"><strong>ISO</strong></span></a>
      <div className="admin-workspace"><span className="workspace-avatar">I</span><span className="workspace-copy"><strong>ISO Mechanical</strong><small>Website workspace</small></span><ChevronDown size={15} /></div>
      <span className="admin-nav-label">WORKSPACE</span>
      <nav className="admin-nav" aria-label="Admin sections">{navItems.map(({ id, label, icon: Icon, count }) => <button key={id} onClick={() => { setSection(id); setMobileOpen(false); setQuery(''); }} className={`admin-nav-link ${section === id ? 'active' : ''}`} title={collapsed ? label : undefined}><Icon size={18} /><span>{label}</span>{count && <small>{count}</small>}</button>)}</nav>
      <div className="admin-sidebar-bottom"><div className="admin-help"><CircleHelp size={17} /><span><strong>Need a hand?</strong><small>Content is saved on this device.</small></span></div><button className="admin-profile"><span className="profile-avatar">S</span><span><strong>Site editor</strong><small>Administrator</small></span><ChevronDown size={15} /></button></div>
    </aside>

    <div className="admin-main">
      <header className="admin-topbar"><div className="admin-top-left"><button className="admin-icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={20} /></button><button className="admin-collapse" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed(!collapsed)}>{collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}</button><span className="crumb">Workspace</span><span className="crumb-sep">/</span><strong>{titleMap[section]}</strong></div><div className="admin-top-right"><span className="save-indicator"><span className="save-dot" />{saved ? 'Saved just now' : 'All changes saved'}</span><a className="view-site-button" href="/" target="_blank" rel="noreferrer">View website <ArrowUpRight size={15} /></a><button className="admin-icon-button notification" aria-label="Notifications"><Bell size={18} /><i /></button><span className="top-avatar">S</span></div></header>

      <main className="admin-content">
        {section === 'overview' && <>
          <div className="admin-heading"><div><span className="admin-overline">SATURDAY, DECEMBER 5, 2026</span><h1>Good morning <span className="heading-wave">✳</span></h1><p>Here’s what’s happening with your website today.</p></div><a href="/" className="live-status"><span /> Website is live <ArrowUpRight size={14} /></a></div>
          <div className="admin-stat-grid"><div className="admin-stat"><span className="stat-icon blue"><FileText size={18} /></span><span className="stat-label">PUBLISHED PAGES</span><strong>04</strong><small><span className="stat-up"><Activity size={13} /> All pages live</span></small></div><div className="admin-stat"><span className="stat-icon orange"><Wrench size={18} /></span><span className="stat-label">ACTIVE SERVICES</span><strong>{data.services.filter((item) => item.enabled).length}</strong><small>In your service catalogue</small></div><div className="admin-stat"><span className="stat-icon violet"><MapPin size={18} /></span><span className="stat-label">SERVICE AREAS</span><strong>{data.areas.length}</strong><small>Communities listed</small></div><div className="admin-stat"><span className="stat-icon green"><ShieldCheck size={18} /></span><span className="stat-label">CONTENT STATUS</span><strong className="stat-ready">Looking good</strong><small>Everything is up to date</small></div></div>
          <div className="admin-dashboard-grid"><section className="admin-panel pages-panel"><div className="panel-heading"><div><span className="panel-kicker">YOUR WEBSITE</span><h2>Pages</h2></div><button className="admin-text-button" onClick={() => setSection('pages')}>Manage pages <ArrowUpRight size={14} /></button></div><div className="page-list">{data.pages.map((page) => <button className="page-item" key={page.id} onClick={() => setSection('pages')}><span className="page-file-icon"><FileText size={17} /></span><span className="page-info"><strong>{page.name}</strong><small>{page.path} <i>·</i> {page.description}</small></span><span className="page-live"><i /> Live</span><ChevronRight size={16} /></button>)}</div><div className="panel-foot"><span><Cloud size={15} /> Changes save automatically on this device</span><span className="sync-check"><Check size={14} /> Synced</span></div></section>
          <section className="admin-panel quick-panel"><div className="panel-heading"><div><span className="panel-kicker">GET THINGS DONE</span><h2>Quick actions</h2></div><span className="quick-spark"><Sparkles size={17} /></span></div><button className="quick-action" onClick={() => { setSection('services'); openEditor('services'); }}><span className="quick-icon orange"><Plus size={17} /></span><span><strong>Add a service</strong><small>Grow your service catalogue</small></span><ChevronRight size={16} /></button><button className="quick-action" onClick={() => { setSection('reviews'); openEditor('reviews'); }}><span className="quick-icon blue"><MessageSquareQuote size={17} /></span><span><strong>Add a customer review</strong><small>Share a customer’s experience</small></span><ChevronRight size={16} /></button><button className="quick-action" onClick={() => { setSection('areas'); openEditor('areas'); }}><span className="quick-icon violet"><MapPin size={17} /></span><span><strong>Update service areas</strong><small>Keep your coverage current</small></span><ChevronRight size={16} /></button><div className="quick-tip"><Sparkles size={15} /><span><strong>A little tip</strong> Update your contact details in Site settings.</span><button aria-label="Open site settings" onClick={() => setSection('settings')}><ArrowUpRight size={15} /></button></div></section></div>
          <div className="admin-bottom-note"><span className="note-icon"><ShieldCheck size={17} /></span><span><strong>Your content is in good shape</strong><small>Website content updates are stored locally in this browser.</small></span><button onClick={() => setSection('settings')}>Site settings <ArrowUpRight size={14} /></button></div>
        </>}

        {section === 'pages' && <><div className="admin-heading"><div><span className="admin-overline">WEBSITE CONTENT</span><h1>Your pages</h1><p>Review the pages that make up your website.</p></div><span className="page-count"><FileText size={15} /> {data.pages.length} pages</span></div><section className="admin-panel pages-management"><div className="panel-heading"><div><span className="panel-kicker">SITE STRUCTURE</span><h2>All pages</h2></div><span className="pages-live-badge"><i /> All published</span></div><div className="page-list">{data.pages.map((page) => <div className="page-item" key={page.id}><span className="page-file-icon"><FileText size={17} /></span><span className="page-info"><strong>{page.name}</strong><small>{page.path} <i>·</i> {page.description}</small></span><span className="page-live"><i /> Published</span><a href={page.path} target="_blank" rel="noreferrer" className="admin-icon-button" aria-label={`View ${page.name}`}><ArrowUpRight size={16} /></a></div>)}</div><div className="page-edit-note"><CircleHelp size={16} /><span>Page layouts are managed in the website code. Edit Services, Reviews, Areas, and Site settings here.</span></div></section></>}

        {['services', 'reviews', 'areas'].includes(section) && <><div className="admin-heading"><div><span className="admin-overline">CONTENT LIBRARY</span><h1>{titleMap[section]}</h1><p>{section === 'services' ? 'Shape the services customers can explore.' : section === 'reviews' ? 'Manage the customer stories shown on your site.' : 'Choose the communities your team serves.'}</p></div><button className="admin-primary-button" onClick={() => openEditor(section)}><Plus size={17} /> {section === 'areas' ? 'Add an area' : section === 'reviews' ? 'Add a review' : 'Add a service'}</button></div><section className="admin-panel content-panel"><div className="content-toolbar"><div className="content-tabs"><span className="content-tab active">All <b>{list.length}</b></span><span className="content-tab">{section === 'services' ? 'Active' : section === 'reviews' ? 'Published' : 'Listed'} <b>{section === 'services' ? data.services.filter((item) => item.enabled).length : list.length}</b></span></div><label className="admin-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${titleMap[section].toLowerCase()}...`} /></label></div>{renderList()}<div className="list-foot">Showing {filtered.length} of {list.length} {titleMap[section].toLowerCase()}</div></section></>}

        {section === 'settings' && <><div className="admin-heading"><div><span className="admin-overline">YOUR BUSINESS</span><h1>Site settings</h1><p>Keep your business details and website identity current.</p></div><span className="settings-saved"><Check size={15} /> Auto-saved</span></div><div className="settings-layout"><section className="admin-panel settings-panel"><div className="panel-heading"><div><span className="panel-kicker">BUSINESS PROFILE</span><h2>General information</h2><p>This information helps customers recognize and reach you.</p></div><span className="settings-avatar"><Snowflake size={23} /></span></div><div className="settings-form"><Field label="Business name" value={data.settings.name} onChange={(v) => update('settings', { ...data.settings, name: v })} /><Field label="Tagline" value={data.settings.tagline} onChange={(v) => update('settings', { ...data.settings, tagline: v })} /><Field label="About your business" multiline value={data.settings.description} onChange={(v) => update('settings', { ...data.settings, description: v })} /><div className="settings-divider" /><span className="settings-subtitle">CONTACT DETAILS</span><div className="settings-form-row"><Field label="Phone number" value={data.settings.phone} onChange={(v) => update('settings', { ...data.settings, phone: v })} /><Field label="Email address" value={data.settings.email || ''} placeholder="you@yourbusiness.com" onChange={(v) => update('settings', { ...data.settings, email: v || null })} /></div><Field label="Street address" value={data.settings.address?.line1} onChange={(v) => update('settings', { ...data.settings, address: { ...data.settings.address, line1: v } })} /><div className="settings-form-row"><Field label="City" value={data.settings.address?.city} onChange={(v) => update('settings', { ...data.settings, address: { ...data.settings.address, city: v } })} /><Field label="State" value={data.settings.address?.state} onChange={(v) => update('settings', { ...data.settings, address: { ...data.settings.address, state: v } })} /><Field label="ZIP code" value={data.settings.address?.postalCode} onChange={(v) => update('settings', { ...data.settings, address: { ...data.settings.address, postalCode: v } })} /></div></div></section><aside className="settings-aside"><div className="admin-panel settings-info"><span className="info-icon"><Cloud size={18} /></span><strong>Your website content</strong><p>Settings and content edits are saved in this browser. Connect a content system to publish changes for all visitors.</p><div className="local-storage-label"><span /> Saved locally</div></div><div className="admin-panel settings-info"><span className="info-icon mint"><ShieldCheck size={18} /></span><strong>Business details</strong><p>Make sure your phone number and service details are current so customers can reach you.</p><button className="admin-text-button" onClick={() => flash('Your business profile is up to date')}>Review details <ArrowUpRight size={14} /></button></div></aside></div></>}
      </main>
    </div>
    {notice && <div className="admin-toast"><Check size={16} /> {notice}</div>}
        {editing && <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditing(null); }}><section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="editor-title"><header><div><span className="panel-kicker">CONTENT EDITOR</span><h2 id="editor-title">{editing.id ? 'Edit' : 'Add'} {editing.kind === 'services' ? 'service' : editing.kind === 'reviews' ? 'review' : 'service area'}</h2></div><button className="admin-icon-button" onClick={() => setEditing(null)} aria-label="Close"><X size={19} /></button></header><div className="modal-fields">{editing.kind === 'areas' ? <Field label="Community or city name" value={editor.name} onChange={(v) => setEditor({ ...editor, name: v })} placeholder="e.g. Annapolis" /> : editing.kind === 'services' ? <><Field label="Service name" value={editor.label} onChange={(v) => setEditor({ ...editor, label: v, shortLabel: editor.shortLabel || v })} placeholder="e.g. AC repair" /><Field label="Short name" value={editor.shortLabel} onChange={(v) => setEditor({ ...editor, shortLabel: v })} /><Field label="Description" multiline value={editor.summary} onChange={(v) => setEditor({ ...editor, summary: v })} /><label className="admin-field"><span>Category</span><select value={editor.tone} onChange={(event) => setEditor({ ...editor, tone: event.target.value })}><option value="cooling">Cooling</option><option value="heating">Heating</option><option value="systems">Systems</option></select></label><ServiceImageUpload value={editor.imageAsset} onChange={(imageAsset) => setEditor({ ...editor, imageAsset })} onError={flash} /><div className="modal-toggle-row"><span><strong>Show on website</strong><small>Make this service visible to visitors</small></span><Toggle checked={editor.enabled} onChange={(v) => setEditor({ ...editor, enabled: v })} label="Show service on website" /></div></> : <><Field label="Customer review" multiline value={editor.quote} onChange={(v) => setEditor({ ...editor, quote: v })} placeholder="Add a verified customer review" /><Field label="Customer name" value={editor.author} onChange={(v) => setEditor({ ...editor, author: v })} /><Field label="Location or context" value={editor.meta} onChange={(v) => setEditor({ ...editor, meta: v })} /><div className="modal-toggle-row"><span><strong>Verified review</strong><small>Only publish reviews confirmed by your team</small></span><Toggle checked={!editor.placeholder} onChange={(v) => setEditor({ ...editor, placeholder: !v })} label="Review verified" /></div></>}</div><footer><button className="admin-secondary-button" onClick={() => setEditing(null)}>Cancel</button><button className="admin-primary-button" onClick={saveEditor}><Check size={16} /> Save changes</button></footer></section></div>}
  </div>;
}
