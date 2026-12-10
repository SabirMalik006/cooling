import { useRef } from 'react';
import useReveals from '../../animations/useReveals';
import useReducedMotion from '../../hooks/useReducedMotion';

export const credentials = [
  { name: 'BBB Accredited Business', kind: 'bbb', logo: '/WhatsApp%20Image%202026-12-09%20at%206.03.41%20PM.jpeg' },
  { name: 'Elite Service - HomeAdvisor', kind: 'elite', logo: '/WhatsApp%20Image%202026-12-09%20at%206.04.35%20PM.jpeg' },
  { name: 'NATE Certified', kind: 'nate', logo: '/WhatsApp%20Image%202026-12-09%20at%205.56.58%20PM.jpeg' },
  { name: 'Mitsubishi Electric', kind: 'mitsubishi', logo: '/WhatsApp%20Image%202026-12-09%20at%206.00.59%20PM.jpeg' },
];

export const equipmentBrands = [
  { name: 'Goodman', kind: 'goodman', logo: '/goodman-logo.png' },
  { name: 'Rheem', kind: 'rheem', logo: '/WhatsApp%20Image%202026-12-09%20at%206.05.42%20PM.jpeg' },
  { name: 'Carrier', kind: 'carrier', logo: '/WhatsApp%20Image%202026-12-09%20at%206.00.24%20PM.jpeg' },
  { name: 'Trane', kind: 'trane', logo: '/WhatsApp%20Image%202026-12-09%20at%206.06.10%20PM.jpeg' },
  { name: 'Weil-McLain', kind: 'weil', logo: '/WhatsApp%20Image%202026-12-09%20at%206.06.29%20PM.jpeg' },
  { name: 'A. O. Smith', kind: 'aosmith', logo: '/WhatsApp%20Image%202026-12-09%20at%206.07.35%20PM.jpeg', crop: true },
  { name: 'Mitsubishi Electric', kind: 'mitsubishi', logo: '/WhatsApp%20Image%202026-12-09%20at%206.00.59%20PM.jpeg' },
  { name: 'Daikin AC', kind: 'daikin', logo: '/daikin-logo.png' },
];

function PartnerLogo({ item }) {
  return (
    <div className={`partner-logo partner-logo--${item.kind}`}>
      <img
        className={`partner-logo__image${item.crop ? ' partner-logo__image--crop' : ''}`}
        src={item.logo}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <span className="partner-logo__copy">
        <strong>{item.name}</strong>
      </span>
    </div>
  );
}

function LogoRow({ items, label, reverse = false }) {
  return (
    <div className={`partner-marquee${reverse ? ' partner-marquee--reverse' : ''}`} role="group" aria-label={label}>
      <div className="partner-marquee__track">
        {Array.from({ length: 4 }, (_, copy) => copy).map((copy) => (
          <div className="partner-marquee__group" key={copy} aria-hidden={copy > 0 || undefined}>
            {items.map((item, index) => <PartnerLogo item={item} key={`${copy}-${item.kind}-${index}`} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PartnerLogoMarquee() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  useReveals(rootRef, { reduced, start: 'top 85%' });

  return (
    <section ref={rootRef} className="partner-logos-section" aria-labelledby="partner-logos-title">
      <div className="shell">
        <div className="partner-logos-section__heading">
          <div className="mx-auto flex max-w-md flex-col items-center justify-center gap-4 text-center">
            <div className="rounded-lg border border-border bg-card px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Partners
            </div>
            <h2 id="partner-logos-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Partners
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We work with all major HVAC brands. Ask us about the system you already own.
            </p>
          </div>
        </div>
      </div>
      <div className="partner-logos-section__rows">
        <LogoRow items={credentials} label="Service credentials and awards" />
        <LogoRow items={equipmentBrands} label="Heating and cooling equipment brands" reverse />
      </div>
    </section>
  );
}
