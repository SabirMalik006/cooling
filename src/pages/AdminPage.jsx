import { useEffect, useMemo, useState } from 'react';
import {
  Activity, AirVent, ArrowUpRight, Bell, Check, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, Cloud, FileText, Handshake, LayoutDashboard, MapPin, Menu, MessageSquareQuote,
  Plus, Search, Settings, ShieldCheck, Snowflake, Sparkles, Trash2, Wrench, X,
} from 'lucide-react';
import { services as siteServices } from '../data/services';
import { faqs as initialFaqs } from '../components/sections/FaqSection';
import { credentials, equipmentBrands } from '../components/sections/PartnerLogoMarquee';
import { testimonials as siteTestimonials } from '../components/ui/testimonials-6';
import townDirectoryData from '../data/townDirectoryData.json';
import { siteConfig as initialSettings } from '../data/siteConfig';
import isoLogo from '../assets/iso-mechanical-logo.jpg';
import '../styles/admin.css';

const STORE = 'iso-admin-content-v2';
const initialServices = siteServices.map((service) => ({ ...service, enabled: true }));
const initialReviews = siteTestimonials.map((review, index) => ({
  id: `home-review-${index + 1}`,
  quote: review.quote,
  author: review.name,
  meta: `${review.role}${review.company ? ` - ${review.company}` : ''}`,
  placeholder: true,
}));
const initialAreas = [...new Set(
  townDirectoryData
    .filter(({ state }) => ['MD', 'DC', 'VA'].includes(state))
    .map(({ name }) => name),
)];
const initialPartners = [
  ...credentials.map((partner) => ({ ...partner, id: `credential-${partner.kind}`, group: 'Credential' })),
  ...equipmentBrands.map((partner) => ({ ...partner, id: `brand-${partner.kind}`, group: 'Equipment brand' })),
];
const starter = {
  services: initialServices,
  reviews: initialReviews,
  areas: initialAreas,
  faqs: initialFaqs.map((faq, index) => ({ ...faq, id: `faq-${index + 1}`, enabled: true })),
  partners: initialPartners,
  settings: initialSettings,
  pages: [
    { id: 'home', name: 'Home page', path: '/', description: 'Hero, trust, services, coverage, reviews, partners and FAQs', status: 'Published', updated: 'Just now' },
    { id: 'about', name: 'About us', path: '/about', description: 'Company story, owner profile, values and service regions', status: 'Published', updated: 'Just now' },
    { id: 'services', name: 'Services', path: '/services', description: 'Heating, cooling, maintenance, controls and air quality', status: 'Published', updated: 'Just now' },
    { id: 'areas', name: 'Service areas', path: '/service-areas', description: 'Maryland, Washington DC, Virginia and town finder', status: 'Published', updated: 'Just now' },
    { id: 'contact', name: 'Contact us', path: '/contact-us', description: '24/7 service request, coverage and contact details', status: 'Published', updated: 'Just now' },
    { id: 'terms', name: 'Terms & conditions', path: '/terms-and-conditions', description: 'Website and service terms', status: 'Published', updated: 'Just now' },
    { id: 'privacy', name: 'Privacy policy', path: '/privacy-policy', description: 'Privacy and information handling', status: 'Published', updated: 'Just now' },
  ],
};
const sectionInventory = [
  { page: 'Home', name: 'Hero', detail: 'Comfort, Engineered for Every Season; primary actions and home imagery.' },
  { page: 'Home', name: 'Why choose ISO', detail: 'Service strengths, careful diagnosis and customer-first benefits.' },
  { page: 'Home', name: 'Services wheel', detail: 'Heating, cooling, maintenance, thermostats and indoor air quality.' },
  { page: 'Home', name: 'Service coverage', detail: 'Millersville base, regional map and request coverage.' },
  { page: 'Home', name: 'Testimonials', detail: 'Sample homeowner stories, clearly identified as samples.' },
  { page: 'Home', name: 'Equipment & partners', detail: 'Equipment brands and credentials marquee.' },
  { page: 'Home', name: 'FAQs', detail: 'Four customer questions about systems, scheduling and service requests.' },
  { page: 'About us', name: 'About hero', detail: 'About ISO Mechanical and the precision-and-comfort message.' },
  { page: 'About us', name: 'Company overview', detail: 'Local service regions, company stats and owner profile.' },
  { page: 'About us', name: 'Mission & values', detail: 'Comfort with purpose, honest guidance and care that lasts.' },
  { page: 'Services', name: 'Service catalogue', detail: 'Seven HVAC service categories with detail and action pages.' },
  { page: 'Service areas', name: 'Town finder', detail: 'Search request-directory communities across Maryland, DC and Virginia.' },
  { page: 'Service areas', name: 'Communities marquee', detail: 'Two moving rows using the same regional town directory.' },
  { page: 'Contact us', name: 'Service request', detail: 'Request form with equipment, service and scheduling details.' },
  { page: 'Contact us', name: 'Coverage & location', detail: 'Regional coverage, Millersville base and contact details.' },
  { page: 'Global', name: 'Header & navigation', detail: 'Main routes and service navigation.' },
  { page: 'Global', name: 'Footer', detail: 'Service links, social icons, 24/7 message and legal links.' },
];
const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'pages', label: 'Pages', icon: FileText, count: '07' },
  { id: 'sections', label: 'Site sections', icon: FileText, count: String(sectionInventory.length).padStart(2, '0') },
  { id: 'services', label: 'Services', icon: Wrench },
  { id: 'reviews', label: 'Reviews', icon: MessageSquareQuote },
  { id: 'faqs', label: 'FAQs', icon: CircleHelp },
  { id: 'areas', label: 'Service areas', icon: MapPin },
  { id: 'partners', label: 'Equipment & partners', icon: Handshake },
  { id: 'settings', label: 'Site settings', icon: Settings },
];
const titleMap = Object.fromEntries(navItems.map((item) => [item.id, item.label]));
const contentCopy = {
  services: { description: 'Manage heating, cooling, maintenance, controls and indoor air quality services.', action: 'Add a service', tab: 'Active' },
  reviews: { description: 'Review the sample stories shown in the homepage testimonials section.', action: 'Add a review', tab: 'Verified' },
  faqs: { description: 'Manage the questions and answers in the homepage FAQ section.', action: 'Add a question', tab: 'Published' },
  areas: { description: 'Manage request-directory towns across Maryland, DC and Virginia.', action: 'Add an area', tab: 'Listed' },
  partners: { description: 'Manage the equipment brands and credentials shown on the homepage.', action: 'Add a partner', tab: 'Shown on site' },
};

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
    {value ? <><img src={value} alt="Service preview" /><div className="image-upload-actions"><label className="admin-secondary-button image-upload-button">Replace image<input type="file" accept="image/*" onChange={handleFile} /></label><button className="image-remove-button" type="button" onClick={() => onChange('')}>Remove</button></div></> : <label className="image-upload-empty"><span className="image-upload-icon"><Plus size={17} /></span><strong>Upload a service image</strong><small>JPG, PNG or WebP Â· optimized for browser storage</small><input type="file" accept="image/*" onChange={handleFile} /></label>}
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
  const contentLists = { services: data.services, reviews: data.reviews, faqs: data.faqs, areas: data.areas, partners: data.partners };
  const list = contentLists[section] || [];
  const filtered = useMemo(() => Array.isArray(list) ? list.filter((item) => String(item.label || item.name || item.author || item.question || item).toLowerCase().includes(query.toLowerCase())) : [], [list, query]);
  const update = (key, value) => setData((current) => ({ ...current, [key]: value }));
  const flash = (message) => { setNotice(message); window.setTimeout(() => setNotice(''), 2300); };
  const openEditor = (kind, item = null) => {
    setEditing({ kind, id: item?.id ?? null });
    const blank = {
      services: { label: '', shortLabel: '', summary: '', tone: 'systems', enabled: true, icon: 'Wrench', image: 'systems' },
      reviews: { quote: '', author: '', meta: '', placeholder: true },
      faqs: { question: '', answer: '', enabled: true },
      partners: { name: '', kind: 'brand', group: 'Equipment brand', enabled: true },
      areas: { name: '' },
    };
    setEditor(item ? { ...item } : blank[kind]);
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
        const name = isArea ? item : item.label || item.author || item.question || item.name || 'Untitled';
        const areaState = isArea ? townDirectoryData.find((town) => town.name === item)?.state : null;
        const detail = section === 'services' ? item.summary : section === 'reviews' ? item.quote : section === 'faqs' ? item.answer : section === 'partners' ? item.group : `Service request directory - ${areaState || 'Maryland'}`;
        const itemState = item.enabled === false ? 'Hidden' : item.placeholder ? 'Draft' : isArea ? 'Listed' : 'Active';
        return <article className="admin-row" key={id}>
          <div className={`admin-row-icon ${section}`}>
            {section === 'services' && item.imageAsset ? <img src={item.imageAsset} alt="" />
              : section === 'services' ? <AirVent size={18} />
                : section === 'reviews' ? <MessageSquareQuote size={18} />
                  : section === 'faqs' ? <CircleHelp size={18} />
                    : section === 'partners' ? <Handshake size={18} />
                      : <MapPin size={18} />}
          </div>
          <div className="admin-row-copy"><div className="admin-row-title">{name}<span className={`admin-pill ${item.enabled === false || item.placeholder ? 'muted' : 'green'}`}>{itemState}</span></div><p>{detail}</p></div>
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
          <div className="admin-heading"><div><span className="admin-overline">SITE CONTENT OVERVIEW</span><h1>Good morning <span className="heading-wave">âœ³</span></h1><p>Hereâ€™s whatâ€™s happening with your website today.</p></div><a href="/" className="live-status"><span /> Website is live <ArrowUpRight size={14} /></a></div>
          <div className="admin-stat-grid"><div className="admin-stat"><span className="stat-icon blue"><FileText size={18} /></span><span className="stat-label">PUBLISHED PAGES</span><strong>{data.pages.length.toString().padStart(2, '0')}</strong><small><span className="stat-up"><Activity size={13} /> All pages live</span></small></div><div className="admin-stat"><span className="stat-icon orange"><Wrench size={18} /></span><span className="stat-label">ACTIVE SERVICES</span><strong>{data.services.filter((item) => item.enabled).length}</strong><small>In your service catalogue</small></div><div className="admin-stat"><span className="stat-icon violet"><MapPin size={18} /></span><span className="stat-label">SERVICE AREAS</span><strong>{data.areas.length}</strong><small>Communities listed</small></div><div className="admin-stat"><span className="stat-icon green"><ShieldCheck size={18} /></span><span className="stat-label">CONTENT STATUS</span><strong className="stat-ready">Looking good</strong><small>Everything is up to date</small></div></div>
          <div className="admin-dashboard-grid"><section className="admin-panel pages-panel"><div className="panel-heading"><div><span className="panel-kicker">YOUR WEBSITE</span><h2>Pages</h2></div><button className="admin-text-button" onClick={() => setSection('pages')}>Manage pages <ArrowUpRight size={14} /></button></div><div className="page-list">{data.pages.map((page) => <button className="page-item" key={page.id} onClick={() => setSection('pages')}><span className="page-file-icon"><FileText size={17} /></span><span className="page-info"><strong>{page.name}</strong><small>{page.path} <i>Â·</i> {page.description}</small></span><span className="page-live"><i /> Live</span><ChevronRight size={16} /></button>)}</div><div className="panel-foot"><span><Cloud size={15} /> Changes save automatically on this device</span><span className="sync-check"><Check size={14} /> Synced</span></div></section>
          <section className="admin-panel quick-panel"><div className="panel-heading"><div><span className="panel-kicker">GET THINGS DONE</span><h2>Quick actions</h2></div><span className="quick-spark"><Sparkles size={17} /></span></div><button className="quick-action" onClick={() => { setSection('services'); openEditor('services'); }}><span className="quick-icon orange"><Plus size={17} /></span><span><strong>Add a service</strong><small>Grow your service catalogue</small></span><ChevronRight size={16} /></button><button className="quick-action" onClick={() => { setSection('reviews'); openEditor('reviews'); }}><span className="quick-icon blue"><MessageSquareQuote size={17} /></span><span><strong>Add a customer review</strong><small>Share a customerâ€™s experience</small></span><ChevronRight size={16} /></button><button className="quick-action" onClick={() => { setSection('areas'); openEditor('areas'); }}><span className="quick-icon violet"><MapPin size={17} /></span><span><strong>Update service areas</strong><small>Keep your coverage current</small></span><ChevronRight size={16} /></button><div className="quick-tip"><Sparkles size={15} /><span><strong>A little tip</strong> Update your contact details in Site settings.</span><button aria-label="Open site settings" onClick={() => setSection('settings')}><ArrowUpRight size={15} /></button></div></section></div>
          <div className="admin-bottom-note"><span className="note-icon"><ShieldCheck size={17} /></span><span><strong>Your content is in good shape</strong><small>Website content updates are stored locally in this browser.</small></span><button onClick={() => setSection('settings')}>Site settings <ArrowUpRight size={14} /></button></div>
        </>}

        {section === 'pages' && <><div className="admin-heading"><div><span className="admin-overline">WEBSITE CONTENT</span><h1>Your pages</h1><p>Review the pages that make up your website.</p></div><span className="page-count"><FileText size={15} /> {data.pages.length} pages</span></div><section className="admin-panel pages-management"><div className="panel-heading"><div><span className="panel-kicker">SITE STRUCTURE</span><h2>All pages</h2></div><span className="pages-live-badge"><i /> All published</span></div><div className="page-list">{data.pages.map((page) => <div className="page-item" key={page.id}><span className="page-file-icon"><FileText size={17} /></span><span className="page-info"><strong>{page.name}</strong><small>{page.path} <i>Â·</i> {page.description}</small></span><span className="page-live"><i /> Published</span><a href={page.path} target="_blank" rel="noreferrer" className="admin-icon-button" aria-label={`View ${page.name}`}><ArrowUpRight size={16} /></a></div>)}</div><div className="page-edit-note"><CircleHelp size={16} /><span>Page layouts are managed in the website code. Use the content libraries for Services, Reviews, FAQs, Service Areas and Partners; Site settings holds your business details.</span></div></section></>}

        {section === 'sections' && <>
          <div className="admin-heading"><div><span className="admin-overline">CONTENT MAP</span><h1>Site sections</h1><p>Every section currently used across the ISO Mechanical website.</p></div><span className="page-count"><FileText size={15} /> {sectionInventory.length} sections</span></div>
          <section className="admin-panel pages-management"><div className="panel-heading"><div><span className="panel-kicker">BY PAGE</span><h2>Section inventory</h2></div><span className="pages-live-badge"><i /> Current site</span></div><div className="page-list">{sectionInventory.map((item) => <div className="page-item" key={`${item.page}-${item.name}`}><span className="page-file-icon"><FileText size={17} /></span><span className="page-info"><strong>{item.name}</strong><small>{item.page} <i>Â·</i> {item.detail}</small></span><span className="page-live"><i /> Active</span></div>)}</div><div className="page-edit-note"><CircleHelp size={16} /><span>Use Services, Reviews, FAQs, Service areas, Partners and Site settings in the sidebar to manage the matching content.</span></div></section>
        </>}
        {['services', 'reviews', 'faqs', 'areas', 'partners'].includes(section) && <>
          <div className="admin-heading"><div><span className="admin-overline">CONTENT LIBRARY</span><h1>{titleMap[section]}</h1><p>{contentCopy[section].description}</p></div><button className="admin-primary-button" onClick={() => openEditor(section)}><Plus size={17} /> {contentCopy[section].action}</button></div>
          <section className="admin-panel content-panel"><div className="content-toolbar"><div className="content-tabs"><span className="content-tab active">All <b>{list.length}</b></span><span className="content-tab">{contentCopy[section].tab} <b>{section === 'services' ? data.services.filter((item) => item.enabled).length : section === 'reviews' ? data.reviews.filter((item) => !item.placeholder).length : section === 'faqs' ? data.faqs.filter((item) => item.enabled !== false).length : list.length}</b></span></div><label className="admin-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${titleMap[section].toLowerCase()}...`} /></label></div>{renderList()}<div className="list-foot">Showing {filtered.length} of {list.length} {titleMap[section].toLowerCase()}</div></section>
        </>}

        {section === 'settings' && <><div className="admin-heading"><div><span className="admin-overline">YOUR BUSINESS</span><h1>Site settings</h1><p>Keep your business details and website identity current.</p></div><span className="settings-saved"><Check size={15} /> Auto-saved</span></div><div className="settings-layout"><section className="admin-panel settings-panel"><div className="panel-heading"><div><span className="panel-kicker">BUSINESS PROFILE</span><h2>General information</h2><p>This information helps customers recognize and reach you.</p></div><span className="settings-avatar"><Snowflake size={23} /></span></div><div className="settings-form"><Field label="Business name" value={data.settings.name} onChange={(v) => update('settings', { ...data.settings, name: v })} /><Field label="Tagline" value={data.settings.tagline} onChange={(v) => update('settings', { ...data.settings, tagline: v })} /><Field label="About your business" multiline value={data.settings.description} onChange={(v) => update('settings', { ...data.settings, description: v })} /><div className="settings-divider" /><span className="settings-subtitle">CONTACT DETAILS</span><div className="settings-form-row"><Field label="Phone number" value={data.settings.phone} onChange={(v) => update('settings', { ...data.settings, phone: v })} /><Field label="Email address" value={data.settings.email || ''} placeholder="you@yourbusiness.com" onChange={(v) => update('settings', { ...data.settings, email: v || null })} /></div><Field label="Street address" value={data.settings.address?.line1} onChange={(v) => update('settings', { ...data.settings, address: { ...data.settings.address, line1: v } })} /><div className="settings-form-row"><Field label="City" value={data.settings.address?.city} onChange={(v) => update('settings', { ...data.settings, address: { ...data.settings.address, city: v } })} /><Field label="State" value={data.settings.address?.state} onChange={(v) => update('settings', { ...data.settings, address: { ...data.settings.address, state: v } })} /><Field label="ZIP code" value={data.settings.address?.postalCode} onChange={(v) => update('settings', { ...data.settings, address: { ...data.settings.address, postalCode: v } })} /></div></div></section><aside className="settings-aside"><div className="admin-panel settings-info"><span className="info-icon"><Cloud size={18} /></span><strong>Content for this website</strong><p>Settings and content edits are saved in this browser. Connect a content system to publish changes for all visitors.</p><div className="local-storage-label"><span /> Saved locally</div></div><div className="admin-panel settings-info"><span className="info-icon mint"><ShieldCheck size={18} /></span><strong>Business details</strong><p>Make sure your phone number and service details are current so customers can reach you.</p><button className="admin-text-button" onClick={() => flash('Your business profile is up to date')}>Review details <ArrowUpRight size={14} /></button></div></aside></div></>}
      </main>
    </div>
    {notice && <div className="admin-toast"><Check size={16} /> {notice}</div>}
        {editing && <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditing(null); }}>
          <section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="editor-title">
            <header><div><span className="panel-kicker">CONTENT EDITOR</span><h2 id="editor-title">{editing.id !== null ? 'Edit' : 'Add'} {{ services: 'service', reviews: 'review', areas: 'community', faqs: 'FAQ', partners: 'partner' }[editing.kind]}</h2></div><button className="admin-icon-button" onClick={() => setEditing(null)} aria-label="Close"><X size={19} /></button></header>
            <div className="modal-fields">
              {editing.kind === 'areas' && <Field label="Town or community" value={editor.name} onChange={(v) => setEditor({ ...editor, name: v })} placeholder="e.g. Annapolis" />}
              {editing.kind === 'services' && <>
                <Field label="Service name" value={editor.label} onChange={(v) => setEditor({ ...editor, label: v, shortLabel: editor.shortLabel || v })} placeholder="e.g. AC repair" />
                <Field label="Short name" value={editor.shortLabel} onChange={(v) => setEditor({ ...editor, shortLabel: v })} />
                <Field label="Description" multiline value={editor.summary} onChange={(v) => setEditor({ ...editor, summary: v })} />
                <label className="admin-field"><span>Category</span><select value={editor.tone} onChange={(event) => setEditor({ ...editor, tone: event.target.value })}><option value="cooling">Cooling</option><option value="heating">Heating</option><option value="systems">Systems</option></select></label>
                <ServiceImageUpload value={editor.imageAsset} onChange={(imageAsset) => setEditor({ ...editor, imageAsset })} onError={flash} />
                <div className="modal-toggle-row"><span><strong>Show in the catalogue</strong><small>Keep this service visible in the admin catalogue</small></span><Toggle checked={editor.enabled} onChange={(v) => setEditor({ ...editor, enabled: v })} label="Service enabled" /></div>
              </>}
              {editing.kind === 'reviews' && <>
                <Field label="Review quote" multiline value={editor.quote} onChange={(v) => setEditor({ ...editor, quote: v })} placeholder="Add a customer-approved review" />
                <Field label="Customer name" value={editor.author} onChange={(v) => setEditor({ ...editor, author: v })} />
                <Field label="Location or context" value={editor.meta} onChange={(v) => setEditor({ ...editor, meta: v })} />
                <div className="modal-toggle-row"><span><strong>Verified review</strong><small>Only mark customer-approved reviews as verified</small></span><Toggle checked={!editor.placeholder} onChange={(v) => setEditor({ ...editor, placeholder: !v })} label="Review verified" /></div>
              </>}
              {editing.kind === 'faqs' && <>
                <Field label="Question" value={editor.question} onChange={(v) => setEditor({ ...editor, question: v })} />
                <Field label="Answer" multiline value={editor.answer} onChange={(v) => setEditor({ ...editor, answer: v })} />
                <div className="modal-toggle-row"><span><strong>Show in FAQ section</strong><small>Visible on the homepage FAQ list</small></span><Toggle checked={editor.enabled !== false} onChange={(v) => setEditor({ ...editor, enabled: v })} label="FAQ visible" /></div>
              </>}
              {editing.kind === 'partners' && <>
                <Field label="Brand or credential name" value={editor.name} onChange={(v) => setEditor({ ...editor, name: v })} />
                <label className="admin-field"><span>Type</span><select value={editor.group} onChange={(event) => setEditor({ ...editor, group: event.target.value })}><option>Equipment brand</option><option>Credential</option></select></label>
                <div className="modal-toggle-row"><span><strong>Show in partner strip</strong><small>Keep this item in the homepage partner list</small></span><Toggle checked={editor.enabled !== false} onChange={(v) => setEditor({ ...editor, enabled: v })} label="Partner visible" /></div>
              </>}
            </div>
            <footer><button className="admin-secondary-button" onClick={() => setEditing(null)}>Cancel</button><button className="admin-primary-button" onClick={saveEditor}><Check size={16} /> Save changes</button></footer>
          </section>
        </div>}
  </div>;
}
