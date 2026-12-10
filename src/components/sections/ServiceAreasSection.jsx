import { useEffect, useRef } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { gsap, EASE } from '../../animations/gsap';
import useReveals from '../../animations/useReveals';
import useReducedMotion from '../../hooks/useReducedMotion';
import { siteConfig } from '../../data/siteConfig';
import { hq, coverageLead, coverageNote, coverageRegions } from '../../data/serviceAreas';
import { mapMeta, mapPaths } from '../../data/marylandMap';
import Button from '../ui/Button';

const CONTEXT_STATES = [
  'pennsylvania',
  'westVirginia',
  'delaware',
  'newJersey',
  'ohio',
];

const SERVICE_REGIONS = [
  { key: 'maryland', label: 'Maryland', color: '#F45A0A', fillOpacity: 0.18 },
  { key: 'districtOfColumbia', label: 'Washington DC', color: '#142C56', fillOpacity: 0.55 },
  { key: 'virginia', label: 'Virginia', color: '#0785D6', fillOpacity: 0.18 },
];

const CONTEXT_LABELS = [
  { text: 'PA', x: 300, y: 40 },
  { text: 'VA', x: 340, y: 470 },
  { text: 'WV', x: 60, y: 300 },
  { text: 'DE', x: 775, y: 150 },
];

export default function ServiceAreasSection() {
  const rootRef = useRef(null);
  const mapRef = useRef(null);
  const reduced = useReducedMotion();

  useReveals(rootRef, { reduced, start: 'top 82%' });

  useEffect(() => {
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      mapRef.current?.querySelectorAll('[data-service-region]').forEach((region) => {
        const length = region.getTotalLength();
        gsap.set(region, { strokeDasharray: length, strokeDashoffset: length, fill: 'transparent' });
        gsap.to(region, {
          strokeDashoffset: 0,
          duration: 2.2,
          ease: EASE,
          scrollTrigger: { trigger: mapRef.current, start: 'top 75%', once: true },
        });
        gsap.to(region, {
          fill: region.dataset.regionColor,
          fillOpacity: Number(region.dataset.fillOpacity),
          duration: 1,
          delay: 1.2,
          scrollTrigger: { trigger: mapRef.current, start: 'top 75%', once: true },
        });
      });

      gsap.from('[data-context]', {
        opacity: 0,
        duration: 1,
        stagger: 0.07,
        ease: 'power2.out',
        scrollTrigger: { trigger: mapRef.current, start: 'top 78%', once: true },
      });

      gsap.from('[data-point]', {
        opacity: 0,
        scale: 0.4,
        transformOrigin: '50% 50%',
        duration: 0.7,
        stagger: 0.1,
        ease: EASE,
        scrollTrigger: { trigger: mapRef.current, start: 'top 72%', once: true },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduced]);

  const marker = mapMeta.marker;
  const points = mapMeta.points;

  return (
    <section
      id="service-areas"
      ref={rootRef}
      aria-labelledby="areas-heading"
      className="relative overflow-hidden bg-iso-ice py-14 sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 50% at 100% 0%, rgba(7,133,214,0.08), transparent 60%), radial-gradient(45% 45% at 0% 100%, rgba(244,90,10,0.06), transparent 60%)',
        }}
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-navy/10" />

      <div className="shell relative">
        <div className="mx-auto flex max-w-md flex-col items-center justify-center gap-4 text-center">
          <div className="rounded-lg border border-border bg-card px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Service Areas
          </div>
          <h2 id="areas-heading" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            <span className="block">Rooted in Millersville,</span>
            <span className="block">Ready for Maryland.</span>
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{coverageNote}</p>
        </div>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-stretch lg:gap-8 xl:gap-10">
          <div className="lg:col-span-5">
            <div className="fade-up relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_26px_60px_-44px_rgba(20,44,86,0.5)]">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-iso-orange via-iso-orange/40 to-iso-blue"
              />
              <div className="flex h-full flex-col p-5 sm:p-7">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-iso-orange/20 bg-iso-soft-white text-iso-orange">
                    <MapPin className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-[0.62rem] font-semibold uppercase tracking-wide2 text-iso-orange">
                      Local service base
                    </p>
                    <h3 className="mt-1 font-display text-[1.25rem] font-bold leading-tight text-navy">
                      {hq.city}, {hq.stateAbbr}
                    </h3>
                  </div>
                </div>

                <address className="mt-6 rounded-xl border border-navy/8 bg-iso-soft-white px-4 py-4 not-italic">
                  <p className="font-display text-[0.96rem] font-semibold leading-snug text-navy">
                    {siteConfig.address.line1}
                  </p>
                  <p className="mt-1 text-[0.86rem] text-iso-charcoal/75">
                    {siteConfig.address.line2}
                  </p>
                  <p className="mt-1 text-[0.76rem] text-iso-charcoal/50">
                    {siteConfig.address.country}
                  </p>
                </address>

                <div className="mt-6 flex flex-1 items-stretch gap-4 border-y border-navy/10 py-5">
                  <span
                    aria-hidden="true"
                    className="w-[3px] shrink-0 self-stretch rounded-full bg-gradient-to-b from-iso-orange via-iso-orange/40 to-iso-blue"
                  />
                  <p className="flex items-center font-display text-[1.08rem] font-semibold leading-[1.6] text-navy/85 sm:text-[1.2rem]">
                    {coverageLead}
                  </p>
                </div>

                <div className="mt-auto pt-6">
                  <Button href="/service-areas#town-finder" variant="primary">
                    Check my area
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              ref={mapRef}
              className="fade-up relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-2.5 shadow-[0_26px_60px_-44px_rgba(20,44,86,0.7)] sm:p-4"
            >
              <div className="mb-2 flex items-center justify-between gap-3 border-b border-navy/10 pb-2.5">
                <span className="font-display text-[0.58rem] font-semibold uppercase tracking-wide2 text-navy/55">
                  {coverageRegions.map((region) => region.label).join(' · ')}
                </span>
                <span className="flex items-center gap-1.5 rounded-full border border-navy/10 bg-iso-soft-white px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.14em] text-iso-charcoal/60">
                  <Navigation className="h-3 w-3 text-iso-blue" aria-hidden="true" />
                  {hq.city}
                </span>
              </div>

              <div className="rounded-xl bg-iso-soft-white/40 p-1 sm:p-2">
                <svg
                  viewBox={`0 0 ${mapMeta.viewWidth} ${mapMeta.viewHeight}`}
                  role="img"
                  aria-label={`Map highlighting Maryland, Washington DC, and Virginia service regions near ${hq.city}`}
                  className="mx-auto h-auto w-full max-h-[22rem] sm:max-h-[26rem] lg:max-h-[24rem] xl:max-h-[27rem]"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <pattern id="area-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M30 0H0V30" fill="none" stroke="#142C56" strokeOpacity="0.05" strokeWidth="1" />
                    </pattern>
                    <radialGradient id="marker-glow">
                      <stop offset="0%" stopColor="#F45A0A" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#F45A0A" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <rect width={mapMeta.viewWidth} height={mapMeta.viewHeight} fill="url(#area-grid)" />

                  {CONTEXT_STATES.map((key) =>
                    mapPaths[key] ? (
                      <path
                        key={key}
                        data-context
                        d={mapPaths[key]}
                        fill="#D9E4EE"
                        fillOpacity="0.55"
                        stroke="#142C56"
                        strokeOpacity="0.16"
                        strokeWidth="1"
                      />
                    ) : null,
                  )}

                  {SERVICE_REGIONS.map((region) => (
                    <path
                      key={region.key}
                      data-service-region
                      data-region-color={region.color}
                      data-fill-opacity={region.fillOpacity}
                      d={mapPaths[region.key]}
                      fill={region.color}
                      fillOpacity={region.fillOpacity}
                      stroke={region.color}
                      strokeOpacity="0.9"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  ))}

                  {CONTEXT_LABELS.map((label) => (
                    <text
                      key={label.text}
                      x={label.x}
                      y={label.y}
                      fill="#142C56"
                      fillOpacity="0.32"
                      fontSize="15"
                      fontWeight="700"
                      letterSpacing="3"
                    >
                      {label.text}
                    </text>
                  ))}

                  {Object.entries(points).map(([key, point]) => {
                    if (point.primary) return null;
                    return (
                      <g data-point key={key}>
                        <circle cx={point.x} cy={point.y} r="4" fill="#142C56" fillOpacity="0.5" />
                        <text
                          x={point.x + 10}
                          y={point.y + 4}
                          fill="#142C56"
                          fillOpacity="0.58"
                          fontSize="13"
                          fontWeight="600"
                        >
                          {point.label}
                        </text>
                      </g>
                    );
                  })}

                  <g data-point>
                    <circle cx={marker.x} cy={marker.y} r="34" fill="url(#marker-glow)" />
                    <circle
                      cx={marker.x}
                      cy={marker.y}
                      r="14"
                      fill="none"
                      stroke="#F45A0A"
                      strokeWidth="2"
                      className={reduced ? '' : 'animate-ping-slow'}
                      style={{ transformOrigin: `${marker.x}px ${marker.y}px` }}
                    />
                    <circle cx={marker.x} cy={marker.y} r="6.5" fill="#F45A0A" />
                    <path
                      d={`M${marker.x - 44} ${marker.y}h22M${marker.x + 22} ${marker.y}h22M${marker.x} ${
                        marker.y - 44
                      }v22M${marker.x} ${marker.y + 22}v22`}
                      stroke="#F45A0A"
                      strokeOpacity="0.5"
                      strokeWidth="1.5"
                    />
                    <text
                      x={marker.x + 52}
                      y={marker.y - 6}
                      fill="#142C56"
                      fontSize="17"
                      fontWeight="800"
                      letterSpacing="0.5"
                    >
                      {points.millersville.label}
                    </text>
                  </g>
                </svg>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-navy/10 pt-2.5 text-[0.62rem] uppercase tracking-[0.14em] text-iso-charcoal/55">
                {SERVICE_REGIONS.map((region) => (
                  <span className="flex items-center gap-1.5" key={region.key}>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: region.color }}
                      aria-hidden="true"
                    />
                    {region.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
