import { useRef } from 'react';
import { MapPin, Search } from 'lucide-react';

import useReveals from '../../animations/useReveals';
import useReducedMotion from '../../hooks/useReducedMotion';
import { coverageRegions } from '../../data/serviceAreas';
import townDirectoryData from '../../data/townDirectoryData.json';
import Button from '../ui/Button';

const REGION_CODES = new Set(['MD', 'DC', 'VA']);
const realRegionNames = [...new Set(
  townDirectoryData.filter(({ state }) => REGION_CODES.has(state)).map(({ name }) => name),
)].sort((a, b) => a.localeCompare(b));

export const ROW_ONE = realRegionNames.filter((_, index) => index % 2 === 0);
export const ROW_TWO = realRegionNames.filter((_, index) => index % 2 === 1);

export function AreaTicker({ areas, duration, reverse = false, label = 'Town and community names' }) {
  const reduced = useReducedMotion();

  return (
    <div
      className={`town-reel ${reverse ? 'town-reel--reverse' : ''} ${reduced ? 'town-reel--static' : ''}`}
      style={{ '--marquee-duration': duration }}
      role="group"
      aria-label={label}
    >
      <div className="town-reel__track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="town-reel__group"
            aria-hidden={copy === 1}
          >
            {areas.map((area) => (
              <span key={`${copy}-${area}`} className="town-reel__name">{area}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function RegionTownsMarquee() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  useReveals(rootRef, { reduced, start: 'top 92%' });

  return (
    <section
      ref={rootRef}
      aria-labelledby="towns-marquee-heading"
      className="relative overflow-hidden bg-iso-soft-white py-14 sm:py-16 lg:py-20"
    >
      <div className="shell relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="eyebrow fade-up justify-center text-iso-orange">
            <span aria-hidden="true" className="h-px w-8 bg-iso-orange" />
            <span className="text-navy/60">Across the region</span>
            <span aria-hidden="true" className="h-px w-8 bg-iso-orange" />
          </div>
          <h2
            id="towns-marquee-heading"
            className="mt-4 font-display text-[clamp(1.6rem,4vw,2.8rem)] font-extrabold leading-[1.1] tracking-tight text-navy"
          >
            Towns and communities <span className="text-iso-orange">we take requests for.</span>
          </h2>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {[
              { label: 'Maryland', code: 'MD' },
              { label: 'Virginia', code: 'VA' },
            ].map((region) => (
              <span
                key={region.code}
                className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-3.5 py-2 text-[0.74rem] font-semibold text-navy shadow-sm"
              >
                <MapPin className="h-3.5 w-3.5 text-iso-orange" aria-hidden="true" />
                {region.label}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_24px_64px_-48px_rgba(20,44,86,0.5)] sm:mt-10">
          <div className="town-reel-row">
            <AreaTicker areas={ROW_ONE} duration="430s" label="Communities marquee row one" />
          </div>
          <div className="town-reel-row town-reel-row--second">
            <AreaTicker areas={ROW_TWO} duration="510s" reverse label="Communities marquee row two" />
          </div>
        </div>

        <p className="fade-up mt-5 text-center text-[0.8rem] leading-relaxed text-iso-charcoal/65 sm:text-sm">
          Don&apos;t see your town?{' '}
          <a className="font-semibold text-navy underline decoration-iso-orange/50 underline-offset-4 transition hover:text-iso-orange" href="/service-areas#town-finder">
            Search the town finder
          </a>{' '}
          or send your ZIP with the request.
        </p>
      </div>
    </section>
  );
}

export default function ServiceAreasMarquee() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  useReveals(rootRef, { reduced, start: 'top 92%' });

  return (
    <section
      ref={rootRef}
      aria-labelledby="contact-areas-heading"
      className="relative isolate overflow-hidden bg-navy-deep py-14 text-white sm:py-16 lg:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-28 top-0 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(7,133,214,0.24),transparent_68%)] blur-3xl" />
        <div className="absolute -bottom-32 -right-24 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(244,90,10,0.2),transparent_68%)] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <svg
          aria-hidden="true"
          className="absolute -right-24 top-1/2 h-[24rem] w-[24rem] -translate-y-1/2 text-white/[0.05]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="198" stroke="currentColor" />
          <circle cx="200" cy="200" r="140" stroke="currentColor" strokeDasharray="4 10" />
          <circle cx="200" cy="200" r="80" stroke="currentColor" />
        </svg>
      </div>

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <div className="eyebrow fade-up text-iso-orange">
              <span aria-hidden="true" className="h-px w-8 bg-iso-orange" />
              <span className="text-white/55">Service areas</span>
            </div>

            <h2
              id="contact-areas-heading"
              className="mt-4 max-w-[24ch] font-display text-[clamp(1.5rem,3.2vw,2.5rem)] font-bold leading-[1.14] tracking-tight text-white"
            >
              Serving <span className="text-iso-orange">communities</span> across Maryland, DC and
              Virginia.
            </h2>

            <p className="fade-up mt-4 max-w-[52ch] text-[0.92rem] leading-[1.75] text-white/65">
              Don&apos;t see your town? Send your ZIP with the request and we&apos;ll confirm
              coverage before anything is scheduled.
            </p>

            <ul className="fade-up mt-6 flex flex-wrap gap-2.5">
              {coverageRegions.map((region) => (
                <li key={region.label}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.07] px-3.5 py-2 text-[0.74rem] font-medium text-white/85 backdrop-blur-sm transition duration-300 hover:border-iso-orange/55 hover:bg-iso-orange/15 hover:text-white">
                    <MapPin className="h-3.5 w-3.5 text-iso-orange" strokeWidth={2} aria-hidden="true" />
                    {region.label === 'Washington, DC' ? 'Washington DC' : region.label}
                  </span>
                </li>
              ))}
            </ul>

          </div>

          <div className="lg:col-span-5">
            <div className="fade-up relative rounded-xl bg-gradient-to-br from-iso-orange via-iso-orange/45 to-iso-blue p-px shadow-[0_34px_80px_-45px_rgba(0,0,0,0.9)] transition duration-500 hover:shadow-[0_40px_90px_-45px_rgba(244,90,10,0.55)]">
              <div className="relative overflow-hidden rounded-[0.95rem] bg-[#0b1c36]/85 p-5 backdrop-blur-md sm:p-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-iso-orange/20 blur-2xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-14 -left-10 h-36 w-36 rounded-full bg-iso-blue/20 blur-2xl"
                />

                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-iso-orange/45 bg-iso-orange/15 text-iso-orange shadow-[0_0_28px_-8px_rgba(244,90,10,0.7)]"
                    >
                      <Search className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.9} />
                    </span>
                    <div>
                      <p className="font-display text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-iso-orange">
                        Not on the list?
                      </p>
                      <p className="mt-1 font-display text-[1.02rem] font-bold text-white">
                        Check your ZIP
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-[0.9rem] leading-[1.75] text-white/80">
                    Don&apos;t see your town? Send your ZIP with the request and we&apos;ll confirm
                    coverage before anything is scheduled.
                  </p>

                  <Button
                    href="/service-areas"
                    variant="primary"
                    className="mt-5 w-full justify-center"
                  >
                    Check your town
                  </Button>

                  <p className="mt-3.5 flex items-center justify-center gap-2 text-center text-[0.66rem] uppercase tracking-[0.14em] text-white/45">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-iso-blue" />
                    Straight answer · no autoresponder
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
