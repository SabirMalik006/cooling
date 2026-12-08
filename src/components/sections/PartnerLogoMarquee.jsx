export const credentials = [
  { name: 'BBB Accredited Business', kind: 'bbb' },
  { name: 'Elite Service - HomeAdvisor', kind: 'elite' },
  { name: 'NATE Certified', kind: 'nate' },
  { name: 'Angi Super Service Award 2025', kind: 'angi' },
  { name: 'Mitsubishi Electric', kind: 'mitsubishi' },
  { name: 'Bryant Factory Authorized Dealer', kind: 'bryant' },
];

export const equipmentBrands = [
  { name: 'Goodman', kind: 'goodman' },
  { name: 'Rheem', kind: 'rheem' },
  { name: 'Carrier', kind: 'carrier' },
  { name: 'Trane', kind: 'trane' },
  { name: 'Weil-McLain', kind: 'weil' },
  { name: 'A. O. Smith', kind: 'aosmith' },
  { name: 'York', kind: 'york' },
  { name: 'Mitsubishi Electric', kind: 'mitsubishi' },
  { name: 'Daikin AC', kind: 'daikin' },
];

function LogoMark({ kind }) {
  if (kind === 'bbb') return <span className="partner-logo__bbb-mark">BBB</span>;
  if (kind === 'elite') return <span className="partner-logo__elite-mark">ELITE<br /><b>SERVICE</b></span>;
  if (kind === 'nate') return <span className="partner-logo__nate-mark">NATE</span>;
  if (kind === 'angi') return <span className="partner-logo__angi-mark">A</span>;
  if (kind === 'mitsubishi') return <span className="partner-logo__mitsubishi-mark" aria-hidden="true"><i /><i /><i /></span>;
  if (kind === 'bryant') return <span className="partner-logo__bryant-mark">B</span>;
  if (kind === 'goodman') return <span className="partner-logo__goodman-mark">G</span>;
  if (kind === 'rheem') return <span className="partner-logo__rheem-mark">R</span>;
  if (kind === 'carrier') return <span className="partner-logo__carrier-mark">C</span>;
  if (kind === 'trane') return <span className="partner-logo__trane-mark">///</span>;
  if (kind === 'weil') return <span className="partner-logo__weil-mark">W</span>;
  if (kind === 'aosmith') return <span className="partner-logo__aosmith-mark">AO</span>;
  if (kind === 'york') return <span className="partner-logo__york-mark">Y</span>;
  if (kind === 'daikin') return <span className="partner-logo__daikin-mark">D</span>;
  return null;
}

function PartnerLogo({ item }) {

  return (
    <div className={`partner-logo partner-logo--${item.kind}`} aria-label={item.name}>
      <LogoMark kind={item.kind} />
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
        {[0, 1].map((copy) => (
          <div className="partner-marquee__group" key={copy} aria-hidden={copy === 1 || undefined}>
            {items.map((item, index) => <PartnerLogo item={item} key={`${copy}-${item.kind}-${index}`} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PartnerLogoMarquee() {
  return (
    <section className="partner-logos-section" aria-labelledby="partner-logos-title">
      <div className="shell">
        <div className="partner-logos-section__heading">
          <span className="partner-logos-section__eyebrow">Brands &amp; credentials</span>
          <h2 id="partner-logos-title">Systems and names you know.</h2>
          <p>We work with all major HVAC brands. Ask us about the system you already own.</p>
        </div>
      </div>
      <div className="partner-logos-section__rows">
        <LogoRow items={credentials} label="Service credentials and awards" />
        <LogoRow items={equipmentBrands} label="Heating and cooling equipment brands" reverse />
      </div>
    </section>
  );
}
