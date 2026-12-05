import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Search } from 'lucide-react';

import useReveals from '../../animations/useReveals';
import useReducedMotion from '../../hooks/useReducedMotion';
import { coverageRegions, serviceAreasSorted } from '../../data/serviceAreas';
import Button from '../ui/Button';

export const ROW_ONE = serviceAreasSorted.filter((_, index) => index % 2 === 0);
export const ROW_TWO = serviceAreasSorted.filter((_, index) => index % 2 === 1);

const PREVIEW_TOWNS = [
  'Millersville',
  'Annapolis',
  'Baltimore',
  'Rockville',
  'Arlington',
  'Alexandria',
];

export function AreaTicker({ areas, duration, reverse = false }) {
  const reduced = useReducedMotion();

  return (
    <div
      className={`marquee ${reverse ? 'marquee--reverse' : ''} ${reduced ? 'marquee-static' : ''}`}
      style={{ '--marquee-duration': duration }}
    >
      <div className="marquee__track items-center">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className={`flex shrink-0 items-center ${reduced ? 'flex-wrap' : ''}`}
            aria-hidden={copy === 1}
          >
            {areas.map((area) => (
              <span key={`${copy}-${area}`} className="flex shrink-0 items-center">
                <span className="whitespace-nowrap px-3 font-display text-[1.08rem] font-semibold tracking-[-0.01em] text-navy transition-colors duration-300 hover:text-iso-orange sm:px-4 sm:text-[1.38rem]">
                  {area}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-iso-orange/70"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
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
              Heating and cooling requests go out from our Millersville base to homes and light
              commercial spaces across all three — coverage confirmed before anything is booked.
            </p>

            <ul className="fade-up mt-6 flex flex-wrap gap-2.5">
              {coverageRegions.map((region) => (
                <li key={region.label}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.07] px-3.5 py-2 text-[0.74rem] font-medium text-white/85 backdrop-blur-sm transition duration-300 hover:border-iso-orange/55 hover:bg-iso-orange/15 hover:text-white">
                    <MapPin className="h-3.5 w-3.5 text-iso-orange" strokeWidth={2} aria-hidden="true" />
                    {region.label}
                  </span>
                </li>
              ))}
            </ul>

            <div className="fade-up mt-4 flex flex-wrap items-center gap-2">
              {PREVIEW_TOWNS.map((town) => (
                <span
                  key={town}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[0.72rem] text-white/55 transition duration-300 hover:border-white/25 hover:text-white/85"
                >
                  {town}
                </span>
              ))}
              <Link
                to="/service-areas"
                className="group inline-flex items-center gap-1.5 rounded-md border border-iso-orange/40 bg-iso-orange/10 px-2.5 py-1.5 text-[0.72rem] font-semibold text-iso-orange transition duration-300 hover:bg-iso-orange hover:text-white"
              >
                All towns
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </Link>
            </div>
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
