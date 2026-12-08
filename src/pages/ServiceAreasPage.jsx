import { useMemo, useRef, useState } from 'react';
import { CheckCircle2, MapPin, Phone, Search, X } from 'lucide-react';

import useReveals from '../animations/useReveals';
import useReducedMotion from '../hooks/useReducedMotion';
import { siteConfig } from '../data/siteConfig';
import { coverageRegions, hq } from '../data/serviceAreas';
import townDirectory from '../data/townDirectoryData.json';
import { townStates } from '../data/townDirectory';
import Button from '../components/ui/Button';
import { RegionTownsMarquee } from '../components/sections/ServiceAreasMarquee';

const COVERAGE_MAP_EMBED = 'https://www.google.com/maps?ll=39.114264,-76.629017&z=9&t=m&output=embed';
const COVERAGE_REGION_TEXT = coverageRegions
  .map((region) => region.label)
  .join(', ')
  .replace(/, ([^,]+)$/, ' & $1');
const COVERAGE_MAP_MARKERS = [
  { label: 'Maryland', left: '66%', top: '30%' },
  { label: 'Washington, DC', left: '28%', top: '49%' },
  { label: 'Virginia', left: '42%', top: '68%' },
];

export default function ServiceAreasPage() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [selectedState, setSelectedState] = useState('all');

  const phoneHref = siteConfig.phone ? `tel:${siteConfig.phone.replace(/[^\d+]/g, '')}` : null;

  useReveals(rootRef, { reduced, start: 'top 88%' });

  const towns = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/\s+/g, '');
    return townDirectory.filter(({ name, state, zips }) => {
      const matchesState = selectedState === 'all' || state === selectedState;
      const matchesQuery = !q || name.toLowerCase().replace(/\s+/g, '').includes(q) || zips.some((zip) => zip.includes(q));
      return matchesState && matchesQuery;
    });
  }, [query, selectedState]);

  return (
    <div ref={rootRef}>
      {/* hero */}
      <section
        aria-labelledby="areas-page-heading"
        className="relative isolate overflow-hidden bg-navy-deep text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(80% 100% at 5% 15%, rgba(244,90,10,0.26), transparent 55%), radial-gradient(60% 80% at 100% 10%, rgba(7,133,214,0.26), transparent 55%), linear-gradient(160deg, #08172f 0%, #102446 45%, #142c56 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-1/2 -z-10 h-[30rem] w-[30rem] -translate-y-1/2 text-white/[0.06]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="198" stroke="currentColor" />
          <circle cx="200" cy="200" r="150" stroke="currentColor" />
          <circle cx="200" cy="200" r="102" stroke="currentColor" strokeDasharray="4 10" />
          <circle cx="200" cy="200" r="54" stroke="currentColor" />
        </svg>

        <div className="shell relative pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="eyebrow fade-up mb-6 inline-flex items-center gap-3 border border-white/20 bg-white/10 px-4 py-2 text-white/90 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)] backdrop-blur-sm">
                Service Areas
              </div>

              <h1
                id="areas-page-heading"
                className="max-w-full text-[clamp(1.45rem,7vw,3.5rem)] font-extrabold leading-[1.15] tracking-mega [word-spacing:0.14em] text-white drop-shadow-[0_6px_24px_rgba(8,23,47,0.55)]"
              >
                <span className="reveal-line block whitespace-nowrap">
                  <span className="text-white">Find your Town,</span>
                </span>
                <span className="reveal-line mt-3 block whitespace-nowrap">
                  <span className="text-iso-orange drop-shadow-[0_2px_12px_rgba(244,90,10,0.35)]">
                    Confirm your Coverage.
                  </span>
                </span>
              </h1>

              <p className="fade-up mt-6 max-w-[54ch] text-[1rem] leading-[1.75] text-white/85 sm:text-[1.04rem]">
                We take heating and cooling requests across{' '}
                {COVERAGE_REGION_TEXT} â€” planned from{' '}
                {hq.city}, {hq.stateAbbr}. Search the town list below, or send your ZIP and
                we&apos;ll confirm before anything is scheduled.
              </p>

              <div className="fade-up mt-7 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Button
                  href="/contact-us"
                  variant="primary"
                  className="inline-flex shrink-0 px-5 py-3 text-[0.72rem] tracking-[0.16em]"
                >
                  {siteConfig.cta.primary.label}
                </Button>
                {phoneHref && siteConfig.phone && (
                  <a
                    href={phoneHref}
                    aria-label={`Call ${siteConfig.name} at ${siteConfig.phone}`}
                    className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-5 py-3 font-display text-[0.72rem] font-semibold uppercase tracking-[0.16em] leading-[1.2] text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/[0.16] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Phone className="h-4 w-4 text-iso-orange" strokeWidth={1.9} aria-hidden="true" />
                    {siteConfig.phone}
                  </a>
                )}
              </div>
            </div>

            <div className="fade-up lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.08] p-4 shadow-[0_30px_70px_-45px_rgba(0,0,0,0.7)] backdrop-blur-md sm:p-5">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-iso-orange to-iso-blue"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/75">
                    Service coverage map
                  </p>
                  <span className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.14em] text-white/65">
                    <MapPin className="h-3.5 w-3.5 text-iso-orange" aria-hidden="true" />
                    {siteConfig.address.city}, {siteConfig.address.stateAbbr}
                  </span>
                </div>

                <div className="relative mt-4 min-h-[18rem] overflow-hidden rounded-xl border border-white/15 bg-iso-ice shadow-[0_18px_42px_-24px_rgba(0,0,0,0.65)]">
                  <iframe
                    title={`Google Map of the ${siteConfig.name} service coverage region around ${siteConfig.address.city}, ${siteConfig.address.stateAbbr}`}
                    src={COVERAGE_MAP_EMBED}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0"
                  />

                  <div className="pointer-events-none absolute inset-0">
                    {COVERAGE_MAP_MARKERS.map((marker) => (
                      <div
                        key={marker.label}
                        style={{ left: marker.left, top: marker.top }}
                        className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
                      >
                        <span className="h-3 w-3 rounded-full border-2 border-white bg-iso-orange shadow-[0_0_0_4px_rgba(244,90,10,0.3)]" />
                        <span className="whitespace-nowrap rounded-full border border-white/20 bg-navy-deep/90 px-2 py-1 font-display text-[0.52rem] font-semibold uppercase tracking-[0.08em] text-white shadow-lg backdrop-blur-sm">
                          {marker.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pointer-events-none absolute bottom-3 left-3 max-w-[15rem] rounded-lg border border-white/20 bg-navy-deep/90 px-3.5 py-2.5 shadow-[0_18px_40px_-28px_rgba(20,44,86,0.9)] backdrop-blur-sm">
                    <p className="font-display text-[0.54rem] font-semibold uppercase tracking-[0.18em] text-iso-orange">
                      Coverage
                    </p>
                    <p className="mt-1 text-[0.74rem] leading-snug text-white">
                      {coverageRegions.map((region) => region.label).join(' Â· ')}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <p className="text-[0.8rem] leading-relaxed text-white/65">
                    Enter your ZIP â€” we confirm the area before anything is scheduled.
                  </p>
                  <a
                    href="#town-finder"
                    className="font-display text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-iso-orange transition hover:text-white"
                  >
                    Find your town â†’
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <RegionTownsMarquee />

      {/* town finder */}
      <section
        id="town-finder"
        aria-labelledby="finder-heading"
        className="relative scroll-mt-24 overflow-hidden bg-iso-soft-white py-14 sm:py-16 lg:py-20"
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
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
            <div className="fade-up inline-flex items-center gap-2 rounded-full border border-navy/12 bg-white px-4 py-1.5 font-display text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-iso-orange shadow-[0_14px_34px_-28px_rgba(20,44,86,0.7)]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-iso-orange" />
              Town finder
            </div>

            <h2
              id="finder-heading"
              className="fade-up max-w-[22ch] text-[clamp(1.5rem,3.2vw,2.5rem)] font-bold leading-[1.1] tracking-tight text-navy"
            >
              Find your town in the list.
            </h2>

            <p className="fade-up max-w-[58ch] text-[0.95rem] leading-[1.75] text-iso-charcoal/75">
              Type a few letters to filter towns and communities across Maryland,
              DC and Virginia. No match? Send your ZIP with the request and we&apos;ll confirm.
            </p>
          </div>

          <div className="fade-up mx-auto mt-8 max-w-2xl">
            <div className="group relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy/40 transition group-focus-within:text-iso-orange"
              >
                <Search className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.9} />
              </span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Type a town or ZIP codeâ€¦ e.g. Annapolis or 21401"
                aria-label="Search towns or ZIP codes we serve"
                className="town-search-input w-full rounded-full border-2 border-navy/10 bg-white py-4 pl-12 pr-12 font-display text-[0.98rem] text-navy shadow-[0_24px_55px_-40px_rgba(20,44,86,0.75)] outline-none transition duration-300 placeholder:text-navy/35 focus:border-iso-orange/70 focus:shadow-[0_28px_60px_-38px_rgba(244,90,10,0.55)]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-navy/12 bg-iso-soft-white text-navy/55 transition hover:border-iso-orange/50 hover:text-iso-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iso-orange"
                >
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {townStates.map((state) => (
                <button
                  key={state.value}
                  type="button"
                  aria-pressed={selectedState === state.value}
                  onClick={() => setSelectedState(state.value)}
                  className={`rounded-full border px-4 py-1.5 font-display text-[0.64rem] font-semibold uppercase tracking-[0.12em] transition ${selectedState === state.value ? 'border-iso-orange bg-iso-orange text-white' : 'border-navy/12 bg-white text-iso-charcoal/70 hover:border-iso-orange/50 hover:text-iso-orange'}`}
                >
                  {state.label}
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-iso-orange/30 bg-iso-orange/10 px-4 py-1.5 font-display text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-iso-orange">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-iso-orange motion-safe:animate-pulse" />
                {query.trim() ? (
                  <>
                    <span className="font-bold">{towns.length}</span> matches
                  </>
                ) : (
                  'All towns'
                )}
              </span>
              <span className="hidden rounded-full border border-navy/12 bg-white px-4 py-1.5 font-display text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-iso-charcoal/60 sm:inline-flex">
                Maryland Â· DC Â· Virginia
              </span>
            </div>
          </div>

          <div className="fade-up mx-auto mt-7 max-w-6xl">
            <div className="relative overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_30px_70px_-52px_rgba(20,44,86,0.8)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/8 bg-gradient-to-r from-iso-soft-white via-white to-iso-soft-white px-5 py-3.5 sm:px-6">
                <span className="flex items-center gap-2 font-display text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-navy/55">
                  <MapPin className="h-3.5 w-3.5 text-iso-orange" aria-hidden="true" />
                  Towns we take requests for
                </span>
                <span className="rounded-full border border-navy/10 bg-white px-3 py-1 font-display text-[0.54rem] font-semibold uppercase tracking-[0.16em] text-iso-charcoal/50">
                  Aâ€“Z
                </span>
              </div>

              <div className="no-scrollbar relative max-h-[26rem] overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
                {query.trim() && towns.length > 0 && (
                  <div
                    role="status"
                    className="mb-4 flex flex-col gap-4 rounded-2xl border border-iso-blue/20 bg-gradient-to-r from-iso-ice-blue/70 via-white to-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-iso-blue"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-[0.98rem] font-bold text-navy">
                          Good news â€” we take service requests for{' '}
                          {towns.length === 1
                            ? `${towns[0].name}, ${towns[0].state}`
                            : 'the areas shown below'}.
                        </p>
                        <p className="mt-1 text-[0.84rem] leading-relaxed text-iso-charcoal/70">
                          Ready to get started? Schedule a service request and we&apos;ll confirm
                          your visit details.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 sm:shrink-0">
                      {phoneHref && (
                        <a
                          href={phoneHref}
                          className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-5 py-3 font-display text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-navy transition hover:border-iso-orange/50 hover:text-iso-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iso-orange"
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          Call to confirm
                        </a>
                      )}
                      <Button
                        href="/contact-us"
                        variant="primary"
                        className="px-5 py-3 text-[0.68rem]"
                      >
                        Schedule service
                      </Button>
                    </div>
                  </div>
                )}

                {towns.length > 0 ? (
                  <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {towns.map((town) => (
                      <li key={town.name}>
                        <span className="flex items-start gap-2 rounded-xl border border-navy/8 bg-iso-soft-white px-3.5 py-2.5 text-[0.82rem] leading-snug text-iso-charcoal/85 transition duration-200 hover:-translate-y-0.5 hover:border-iso-orange/50 hover:bg-white hover:text-navy hover:shadow-[0_14px_28px_-22px_rgba(244,90,10,0.55)]">
                          <MapPin
                            className="h-3.5 w-3.5 shrink-0 text-iso-orange/70 transition group-hover:text-iso-orange"
                            strokeWidth={1.9}
                            aria-hidden="true"
                          />
                          <span className="min-w-0">{town.name}<span className="ml-1.5 text-[0.68rem] text-iso-charcoal/55">{town.state}</span>{town.zips.length > 0 && <span className="mt-0.5 block break-words text-[0.68rem] text-iso-charcoal/55">ZIP {town.zips.join(', ')}</span>}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex flex-col items-center gap-4 px-4 py-10 text-center">
                    <span
                      aria-hidden="true"
                      className="grid h-12 w-12 place-items-center rounded-full border border-navy/12 bg-iso-soft-white text-navy/45"
                    >
                      <Search className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <div>
                      <p className="font-display text-[1.05rem] font-bold text-navy">
                        No town matches â€œ{query.trim()}â€
                      </p>
                      <p className="mx-auto mt-1.5 max-w-[46ch] text-[0.88rem] leading-relaxed text-iso-charcoal/70">
                        Before scheduling, call us to confirm whether we serve your area. We&apos;ll
                        be happy to help.
                      </p>
                    </div>
                    {phoneHref && (
                      <a
                        href={phoneHref}
                        className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-5 py-3 font-display text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-navy transition hover:border-iso-orange/50 hover:text-iso-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iso-orange"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Call to confirm
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/80 to-transparent"
              />
            </div>

            <p className="mx-auto mt-4 max-w-[62ch] text-center text-[0.76rem] leading-relaxed text-iso-charcoal/55">
              Towns are listed for confirmation â€” every request is checked against our{' '}
              {hq.city}, {hq.stateAbbr} base before a visit is scheduled.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}

