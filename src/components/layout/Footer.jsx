import { useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { activeServices } from '../../data/services';
import { coverageRegions } from '../../data/serviceAreas';
import useReveals from '../../animations/useReveals';
import useReducedMotion from '../../hooks/useReducedMotion';
import { useLenisRef } from './LenisProvider';
import logo from '../../assets/iso-mechanical-logo.jpg';

const year = new Date().getFullYear();
const socialPlatforms = [
  { label: 'Facebook', Icon: Facebook, color: '#1877F2' },
  { label: 'Instagram', Icon: Instagram, gradient: 'linear-gradient(135deg, #833AB4 0%, #E1306C 52%, #FCAF45 100%)' },
  { label: 'X', Icon: XLogo, color: '#fff' },
  { label: 'LinkedIn', Icon: Linkedin, color: '#0A66C2' },
];

function XLogo({ className, style }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      style={style}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.901 1.153h3.68L14.54 10.4l9.5 12.6h-7.44l-5.83-7.63-6.67 7.63H.42l8.59-9.83L.12 1.153h7.63l5.27 6.97 5.88-6.97ZM17.61 20.9h2.04L6.64 3.14H4.45L17.61 20.9Z" />
    </svg>
  );
}

function ColumnHeading({ children }) {
  return (
    <h3 className="mb-5 font-display text-[0.6rem] font-semibold uppercase tracking-wide2 text-iso-blue">
      {children}
    </h3>
  );
}

export default function Footer() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  const lenisRef = useLenisRef();
  const { pathname } = useLocation();

  useReveals(rootRef, { reduced, start: 'top 92%' });

  const isCurrentPage = (href) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
  const scrollToTopWhenCurrent = (event, href) => {
    if (pathname === href) {
      event.preventDefault();
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(0, { immediate: reduced });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: reduced ? 'auto' : 'smooth' });
      }
    }
  };
  const footerLinkClass = (href) =>
    `link-underline block rounded-md px-2.5 py-1.5 text-[0.9rem] transition hover:text-white sm:-mx-2.5 ${
      isCurrentPage(href)
        ? 'bg-iso-orange font-bold text-white shadow-[0_8px_24px_-12px_rgba(244,90,10,0.9)] ring-1 ring-inset ring-iso-orange'
        : 'text-white/65'
    }`;

  return (
    <footer
      ref={rootRef}
      className="relative isolate overflow-hidden bg-navy-deep pt-4 text-white sm:pt-6"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(55% 55% at 85% 10%, rgba(7,133,214,0.16), transparent 65%), radial-gradient(45% 45% at 5% 95%, rgba(244,90,10,0.12), transparent 70%)',
        }}
      />

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 -z-10 h-[30rem] w-[30rem] text-white/[0.07]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="198" stroke="currentColor" />
        <circle cx="200" cy="200" r="150" stroke="currentColor" />
        <circle cx="200" cy="200" r="102" stroke="currentColor" strokeDasharray="4 8" />
        <circle cx="200" cy="200" r="54" stroke="currentColor" />
      </svg>

      <div className="shell relative">
        {/* link grid */}
        <div className="grid gap-10 py-14 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-center justify-center gap-4 sm:justify-start">
              <span className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden bg-white ring-1 ring-white/20">
                <img
                  src={logo}
                  alt="ISO Mechanical, Heating & Cooling Services"
                  className="h-full w-full object-contain"
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="flex flex-col text-left leading-tight">
                <span className="font-display text-[1.15rem] font-extrabold uppercase tracking-[0.05em] text-white">
                  ISO Mechanical
                </span>
                <span className="mt-1.5 font-display text-[0.55rem] font-semibold uppercase tracking-wide2 text-white/55">
                  {siteConfig.tagline}
                </span>
              </span>
            </div>

            <p className="mx-auto mt-6 max-w-[36ch] text-[0.9rem] leading-relaxed text-white/55 sm:mx-0">
              Heating and cooling services for homes and light commercial spaces, planned with
              precision and delivered with care.
            </p>

            <div className="mt-8">
              <ul aria-label="Social platforms" className="flex justify-center gap-3 sm:justify-start">
                {socialPlatforms.map(({ label, Icon, color, gradient }) => (
                  <li key={label}>
                    <span
                      role="img"
                      aria-label={label}
                      className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/[0.04] transition duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-white/40 sm:h-14 sm:w-14"
                      style={{
                        borderColor: gradient ? '#E1306C' : color,
                        background: gradient || 'rgba(255,255,255,0.04)',
                      }}
                    >
                      <Icon
                        className="h-5 w-5 sm:h-6 sm:w-6"
                        style={{ color: gradient ? '#fff' : color }}
                        strokeWidth={2.1}
                        aria-hidden="true"
                      />
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mx-auto mt-5 max-w-[36ch] text-[0.88rem] leading-relaxed text-white/65 sm:mx-0">
                We provide HVAC service 24/7. Whenever you need us,{' '}
                <Link to="/contact-us" className="font-semibold text-white underline decoration-iso-orange/70 underline-offset-4 transition-colors hover:text-iso-orange">
                  contact our team
                </Link>
                .
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <ColumnHeading>Explore</ColumnHeading>
            <ul className="flex flex-col items-center gap-3 sm:items-start">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    onClick={(event) => scrollToTopWhenCurrent(event, item.href)}
                    aria-current={isCurrentPage(item.href) ? 'page' : undefined}
                    className={footerLinkClass(item.href)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {siteConfig.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    onClick={(event) => scrollToTopWhenCurrent(event, item.href)}
                    aria-current={isCurrentPage(item.href) ? 'page' : undefined}
                    className={footerLinkClass(item.href)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="HVAC services" className="lg:col-span-3">
            <ColumnHeading>Services</ColumnHeading>
            <ul className="grid grid-cols-1 justify-items-center gap-3 sm:justify-items-start">
              {activeServices.slice(0, 8).map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.href}
                    onClick={(event) => scrollToTopWhenCurrent(event, service.href)}
                    aria-current={isCurrentPage(service.href) ? 'page' : undefined}
                    className={footerLinkClass(service.href)}
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/services"
              onClick={(event) => scrollToTopWhenCurrent(event, '/services')}
              aria-current={pathname === '/services' ? 'page' : undefined}
              className={`mt-4 inline-block rounded-md px-2.5 py-1.5 font-display text-[0.62rem] font-bold uppercase tracking-[0.16em] transition sm:-ml-2.5 ${
                pathname === '/services'
                  ? 'bg-iso-orange text-white shadow-[0_8px_24px_-12px_rgba(244,90,10,0.9)] ring-1 ring-inset ring-iso-orange'
                  : 'text-iso-orange hover:text-white'
              }`}
            >
              See All Services
            </Link>
          </nav>

          <nav aria-label="Service areas" className="lg:col-span-3">
            <ColumnHeading>Service Areas</ColumnHeading>
            <ul className="flex flex-col items-center gap-3 sm:items-start">
              {coverageRegions.map((region) => (
                <li key={region.label}>
                  <span className="text-[0.9rem] text-white/75">
                    {region.label === 'Washington DC' ? 'Washington, DC' : region.label}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              to="/service-areas#town-finder"
              className={`mt-4 inline-block rounded-md px-2.5 py-1.5 font-display text-[0.62rem] font-bold uppercase tracking-[0.16em] transition sm:-ml-2.5 ${
                pathname === '/service-areas'
                  ? 'bg-iso-orange text-white shadow-[0_8px_24px_-12px_rgba(244,90,10,0.9)] ring-1 ring-inset ring-iso-orange'
                  : 'text-iso-orange hover:text-white'
              }`}
            >
              Check My Area
            </Link>
            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="font-display text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-white/45">
                Business hours
              </p>
              <dl className="mt-2 space-y-1.5 text-[0.82rem] text-white/75">
                <div className="flex items-center justify-between gap-4">
                  <dt>Mon to Fri</dt>
                  <dd className="font-semibold text-white">7:30 AM to 4:30 PM</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt>Sat to Sun</dt>
                  <dd className="font-semibold text-white">Closed</dd>
                </div>
              </dl>
              <p className="mt-3 border-l-2 border-iso-orange pl-2.5 text-[0.78rem] font-semibold leading-relaxed text-white">
                Emergency service available 24/7
              </p>
            </div>
          </nav>
        </div>

        <div className="flex flex-col items-center gap-3 border-t border-white/10 py-7 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-[0.75rem] text-white/45">
            © {year} {siteConfig.fullName}. All rights reserved.
          </p>
          <p className="text-[0.75rem] text-white/35 sm:text-right">
            {siteConfig.address.line1}, {siteConfig.address.line2}
          </p>
        </div>
      </div>
    </footer>
  );
}
