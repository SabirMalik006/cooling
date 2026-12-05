import { useMemo, useRef, useState } from 'react';
import { MapPin, Phone, Search, X } from 'lucide-react';

import useReveals from '../animations/useReveals';
import useReducedMotion from '../hooks/useReducedMotion';
import { siteConfig } from '../data/siteConfig';
import { coverageRegions, hq, serviceAreasSorted } from '../data/serviceAreas';
import Button from '../components/ui/Button';
import ContactCoverageSection from '../components/sections/ContactCoverageSection';
import { AreaTicker, ROW_ONE, ROW_TWO } from '../components/sections/ServiceAreasMarquee';

export default function ServiceAreasPage() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  const [query, setQuery] = useState('');

  const phoneHref = siteConfig.phone ? `tel:${siteConfig.phone.replace(/[^\d+]/g, '')}` : null;

  useReveals(rootRef, { reduced, start: 'top 88%' });

  const towns = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return serviceAreasSorted;
    return serviceAreasSorted.filter((town) => town.toLowerCase().includes(q));
  }, [query]);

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
                <span aria-hidden="true" className="h-px w-7 bg-iso-orange" />
                Service Areas
              </div>

              <h1
                id="areas-page-heading"
                className="max-w-full text-[clamp(1.45rem,7vw,3.5rem)] font-extrabold leading-[1.05] tracking-mega text-white drop-shadow-[0_6px_24px_rgba(8,23,47,0.55)]"
              >
                <span className="reveal-line block whitespace-nowrap">
                  <span className="text-white">Find your town,</span>
                </span>
                <span className="reveal-line mt-1 block whitespace-nowrap">
                  <span className="text-iso-orange drop-shadow-[0_2px_12px_rgba(244,90,10,0.35)]">
                    confirm your coverage.
                  </span>
                </span>
              </h1>

              <p className="fade-up mt-6 max-w-[54ch] text-[1rem] leading-[1.75] text-white/85 sm:text-[1.04rem]">
                We take heating and cooling requests across{' '}
                {coverageRegions.map((region) => region.label).join(', ')} — planned from{' '}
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
              <div className="relative overflow-hidden rounded-lg border border-white/15 bg-white/[0.08] p-6 shadow-[0_30px_80px_-45px_rgba(0,0,0,0.7)] backdrop-blur-md sm:p-7">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-iso-orange to-iso-blue"
                />

                <div className="flex items-center justify-between gap-3">
                  <p className="font-display text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-iso-blue">
                    Coverage radar
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-display text-[0.54rem] font-semibold uppercase tracking-[0.16em] text-white/75">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-iso-orange motion-safe:animate-pulse" />
                    Live check
                  </span>
                </div>

                <div className="relative mt-5 grid place-items-center overflow-hidden rounded-md border border-white/10 bg-navy-deep/50 py-7">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.14]"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                      backgroundSize: '26px 26px',
                    }}
                  />

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 240"
                    className="relative h-44 w-44 sm:h-48 sm:w-48"
                    fill="none"
                  >
                    <circle cx="120" cy="120" r="112" stroke="rgba(255,255,255,0.16)" />
                    <circle cx="120" cy="120" r="82" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 9" />
                    <circle cx="120" cy="120" r="52" stroke="rgba(7,133,214,0.35)" />
                    <g className="origin-center motion-safe:animate-[spin_14s_linear_infinite]">
                      <path
                        d="M120 120 L120 8 A112 112 0 0 1 199 41 Z"
                        fill="url(#radar-sweep)"
                      />
                    </g>
                    <circle cx="120" cy="120" r="7" fill="#F45A0A" />
                    <circle cx="120" cy="120" r="7" stroke="rgba(244,90,10,0.5)" strokeWidth="6" className="origin-center motion-safe:animate-ping" />
                    <circle cx="64" cy="86" r="3.5" fill="rgba(7,133,214,0.9)" />
                    <circle cx="176" cy="94" r="3.5" fill="rgba(255,255,255,0.7)" />
                    <circle cx="86" cy="170" r="3.5" fill="rgba(255,255,255,0.55)" />
                    <circle cx="164" cy="160" r="3.5" fill="rgba(7,133,214,0.7)" />
                    <circle cx="132" cy="52" r="3" fill="rgba(255,255,255,0.5)" />
                    <defs>
                      <linearGradient id="radar-sweep" x1="120" y1="120" x2="180" y2="30" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#0785D6" stopOpacity="0.55" />
                        <stop offset="1" stopColor="#0785D6" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <span className="pointer-events-none absolute left-3 top-3 rounded border border-white/15 bg-white/10 px-2 py-1 font-display text-[0.5rem] font-semibold uppercase tracking-[0.16em] text-white/70 backdrop-blur-sm">
                    Annapolis
                  </span>
                  <span className="pointer-events-none absolute bottom-3 right-3 rounded border border-white/15 bg-white/10 px-2 py-1 font-display text-[0.5rem] font-semibold uppercase tracking-[0.16em] text-white/70 backdrop-blur-sm">
                    Arlington
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <p className="text-[0.8rem] leading-relaxed text-white/60">
                    Enter your ZIP — we confirm the area before anything is scheduled.
                  </p>
                  <a
                    href="#town-finder"
                    className="font-display text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-iso-orange transition hover:text-white"
                  >
                    Find your town →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
                placeholder="Type a town name… e.g. Annapolis"
                aria-label="Search towns we serve"
                className="w-full rounded-full border-2 border-navy/10 bg-white py-4 pl-12 pr-12 font-display text-[0.98rem] text-navy shadow-[0_24px_55px_-40px_rgba(20,44,86,0.75)] outline-none transition duration-300 placeholder:text-navy/35 focus:border-iso-orange/70 focus:shadow-[0_28px_60px_-38px_rgba(244,90,10,0.55)]"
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
                Maryland · DC · Virginia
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
                  A–Z
                </span>
              </div>

              <div className="no-scrollbar relative max-h-[26rem] overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
                {towns.length > 0 ? (
                  <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {towns.map((town) => (
                      <li key={town}>
                        <span className="flex items-center gap-2 rounded-full border border-navy/8 bg-iso-soft-white px-3.5 py-2.5 text-[0.82rem] leading-snug text-iso-charcoal/85 transition duration-200 hover:-translate-y-0.5 hover:border-iso-orange/50 hover:bg-white hover:text-navy hover:shadow-[0_14px_28px_-22px_rgba(244,90,10,0.55)]">
                          <MapPin
                            className="h-3.5 w-3.5 shrink-0 text-iso-orange/70 transition group-hover:text-iso-orange"
                            strokeWidth={1.9}
                            aria-hidden="true"
                          />
                          <span className="truncate">{town}</span>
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
                        No town matches “{query.trim()}”
                      </p>
                      <p className="mx-auto mt-1.5 max-w-[46ch] text-[0.88rem] leading-relaxed text-iso-charcoal/70">
                        Coverage is confirmed request by request — send your ZIP with the request and
                        we&apos;ll tell you straight if it&apos;s in range.
                      </p>
                    </div>
                    <Button href="/contact-us" variant="primary">
                      Send a request
                    </Button>
                  </div>
                )}
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/80 to-transparent"
              />
            </div>

            <p className="mx-auto mt-4 max-w-[62ch] text-center text-[0.76rem] leading-relaxed text-iso-charcoal/55">
              Towns are listed for confirmation — every request is checked against our{' '}
              {hq.city}, {hq.stateAbbr} base before a visit is scheduled.
            </p>
          </div>
        </div>
      </section>

      {/* coverage / map */}
      <ContactCoverageSection requestHref="/contact-us" />

      {/* moving town band */}
      <section
        aria-labelledby="towns-band-heading"
        className="relative overflow-hidden border-b border-navy/10 bg-white py-12 sm:py-14 lg:py-16"
      >
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="fade-up">
              <div className="eyebrow text-iso-orange">
                <span aria-hidden="true" className="h-px w-8 bg-iso-orange" />
                <span className="text-navy/60">Across the region</span>
              </div>
              <h2
                id="towns-band-heading"
                className="mt-4 max-w-[26ch] font-display text-[clamp(1.35rem,2.8vw,2rem)] font-bold leading-[1.14] tracking-tight text-navy"
              >
                Towns and communities we take requests for.
              </h2>
            </div>
            <p className="fade-up max-w-[36ch] border-l-2 border-iso-orange/70 pl-4 text-[0.86rem] leading-[1.7] text-iso-charcoal/70">
              Don&apos;t see your town in the moving list? Search above — or send your ZIP with the
              request.
            </p>
          </div>
        </div>

        <div className="fade-up relative mt-8 sm:mt-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white via-white/80 to-transparent sm:w-32"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white via-white/80 to-transparent sm:w-32"
          />

          <div className="border-y border-navy/10 bg-gradient-to-b from-white to-iso-soft-white/50 py-4">
            <AreaTicker areas={ROW_ONE} duration="480s" />
          </div>
          <div className="border-b border-navy/10 bg-gradient-to-b from-white to-iso-soft-white/50 py-4">
            <AreaTicker areas={ROW_TWO} duration="560s" reverse />
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="relative overflow-hidden bg-iso-ice py-14 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(50% 60% at 100% 100%, rgba(244,90,10,0.08), transparent 60%)',
          }}
        />
        <div className="shell relative">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
            <h2 className="fade-up max-w-[24ch] text-[clamp(1.4rem,3vw,2.2rem)] font-bold leading-[1.15] tracking-tight text-navy">
              Add your ZIP code to check your area, then schedule your service.
            </h2>
            <div className="fade-up flex flex-wrap items-center justify-center gap-3">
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
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-navy/15 bg-white px-5 py-3 font-display text-[0.72rem] font-semibold uppercase tracking-[0.16em] leading-[1.2] text-navy/75 transition duration-300 hover:-translate-y-0.5 hover:border-iso-orange/50 hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iso-orange"
                >
                  <Phone className="h-4 w-4 text-iso-orange" strokeWidth={1.9} aria-hidden="true" />
                  {siteConfig.phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
