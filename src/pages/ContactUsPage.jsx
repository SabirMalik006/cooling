import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowDown, CalendarCheck, ClipboardList, ShieldCheck } from 'lucide-react';

import useReveals from '../animations/useReveals';
import useReducedMotion from '../hooks/useReducedMotion';
import { useLenisRef } from '../components/layout/LenisProvider';
import ServiceRequestForm from '../components/layout/ServiceRequestForm';
import ServiceAreasMarquee from '../components/sections/ServiceAreasMarquee';
import LocationSection from '../components/sections/LocationSection';

const HIGHLIGHTS = [
  {
    icon: ClipboardList,
    title: 'Clear request',
    body: 'Share the service, your ZIP, and a few details so we can route it correctly.',
  },
  {
    icon: CalendarCheck,
    title: 'Right scheduling',
    body: 'We confirm scope and timing with you before anything is locked in.',
  },
  {
    icon: ShieldCheck,
    title: 'Comfort-first approach',
    body: 'Recommendations focused on reliable heating, cooling, and year-round performance.',
  },
];

export default function ContactUsPage() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  const lenisRef = useLenisRef();
  const location = useLocation();

  useEffect(() => {
    if (location.hash !== '#request-service' || !location.search.includes('service=')) return undefined;

    const timer = window.setTimeout(() => {
      const section = document.getElementById('request-service');
      if (section && lenisRef?.current) {
        lenisRef.current.scrollTo(section, { immediate: reduced });
      } else {
        section?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
    }, 450);

    return () => window.clearTimeout(timer);
  }, [location.hash, location.search, reduced, lenisRef]);

  const scrollToForm = () => {
    const section = document.getElementById('request-service');
    if (!section) return;
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(section, { immediate: reduced });
    } else {
      section.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
    const firstField = section.querySelector('input, select, textarea');
    if (firstField) {
      window.setTimeout(() => firstField.focus({ preventScroll: true }), reduced ? 0 : 700);
    }
  };

  useReveals(rootRef, { reduced, start: 'top 88%' });

  return (
    <div ref={rootRef}>
      <section
        aria-labelledby="contact-heading"
        className="relative isolate overflow-hidden bg-navy-deep text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(80% 100% at 5% 15%, rgba(244,90,10,0.28), transparent 55%), radial-gradient(60% 80% at 100% 10%, rgba(7,133,214,0.28), transparent 55%), radial-gradient(50% 60% at 70% 90%, rgba(7,133,214,0.12), transparent 60%), linear-gradient(160deg, #08172f 0%, #102446 45%, #142c56 100%)',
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
          className="pointer-events-none absolute -right-28 top-1/2 -z-10 h-[32rem] w-[32rem] -translate-y-1/2 text-white/[0.06]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="198" stroke="currentColor" />
          <circle cx="200" cy="200" r="150" stroke="currentColor" />
          <circle cx="200" cy="200" r="102" stroke="currentColor" strokeDasharray="4 10" />
          <circle cx="200" cy="200" r="54" stroke="currentColor" />
        </svg>

        <div className="shell relative pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="eyebrow fade-up mb-6 inline-flex items-center gap-3 border border-white/20 bg-white/10 px-4 py-2 text-white/90 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)] backdrop-blur-sm">
                <span aria-hidden="true" className="h-px w-7 bg-iso-orange" />
                Schedule a Service
              </div>

              <h1
                id="contact-heading"
                className="max-w-[15ch] text-[clamp(2.15rem,5.2vw,3.75rem)] font-extrabold leading-[1.04] tracking-mega [word-spacing:0.12em] text-white drop-shadow-[0_6px_24px_rgba(8,23,47,0.55)]"
              >
                <span className="reveal-line block">
                  <span className="text-white">Book service,</span>
                </span>
                {' '}
                <span className="reveal-line mt-1 block">
                  <span className="text-iso-orange drop-shadow-[0_2px_12px_rgba(244,90,10,0.35)]">
                    on your time.
                  </span>
                </span>
              </h1>

              <p className="fade-up mt-6 max-w-[52ch] text-[1rem] leading-[1.75] text-white/85 drop-shadow-[0_2px_10px_rgba(8,23,47,0.45)] sm:text-[1.06rem]">
                Tell us what your space needs and choose the service that fits. We review every
                request and come back with clear next steps, no autoresponders, no guesswork. To
                get our services in your town, fill out the form below and we&apos;ll take it from
                there.
              </p>

              <div
                aria-hidden="true"
                className="fade-up mt-9 h-px w-full max-w-[30rem] bg-gradient-to-r from-white/25 via-white/10 to-transparent"
              />

              <div className="fade-up mt-7 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="group relative inline-flex shrink-0 items-center gap-3 self-start overflow-hidden rounded-full border border-white/25 bg-white/10 py-2 pl-5 pr-2.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6),inset_0_1px_0_0_rgba(255,255,255,0.18)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/[0.16] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:self-auto"
                  >
                    <span className="relative font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white">
                      Fill contact form
                    </span>
                    <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-iso-orange text-white shadow-[0_12px_28px_-12px_rgba(244,90,10,0.9)] transition duration-300 group-hover:shadow-[0_16px_34px_-12px_rgba(244,90,10,1)]">
                      <ArrowDown
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
              </div>
            </div>

            <div className="fade-up lg:col-span-5">
              <div className="group relative overflow-hidden rounded-lg border border-white/15 bg-gradient-to-b from-white/[0.12] to-white/[0.06] shadow-[0_30px_80px_-45px_rgba(0,0,0,0.7)] backdrop-blur-md transition duration-500 hover:border-white/25">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px]"
                  style={{ background: 'linear-gradient(90deg, #F45A0A, #0785D6)' }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-iso-blue/20 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-iso-orange/15 blur-2xl"
                />

                <div className="relative flex items-center justify-between gap-4 border-b border-white/12 px-6 py-5 sm:px-7">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                      {!reduced && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-iso-orange opacity-70" />
                      )}
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-iso-orange" />
                    </span>
                    <p className="font-display text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white">
                      How it works
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-iso-orange/40 bg-iso-orange/15 px-3 py-1 font-display text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-iso-orange">
                    3 steps
                  </span>
                </div>

                <ol className="relative px-4 py-5 sm:px-5 sm:py-6">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-12 left-[2.6rem] top-12 w-px bg-gradient-to-b from-iso-orange/60 via-white/25 to-transparent sm:left-[2.9rem]"
                  />
                  {HIGHLIGHTS.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <li
                        key={item.title}
                        className={`relative -mx-2 flex gap-4 rounded-md px-2 py-2 transition duration-300 hover:bg-white/[0.07] ${
                          index > 0 ? 'mt-4 border-t border-white/[0.08] pt-5' : ''
                        }`}
                      >
                        <span className="relative z-10 mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-iso-orange/45 bg-navy-deep text-iso-orange shadow-[0_0_0_4px_rgba(8,23,47,0.7),0_0_24px_-6px_rgba(244,90,10,0.55)] transition duration-300 group-hover:border-iso-orange/70">
                          <Icon className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.8} aria-hidden="true" />
                        </span>
                        <div className="min-w-0 pt-0.5">
                          <p className="font-display text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-iso-orange/85">
                            Step {String(index + 1).padStart(2, '0')}
                          </p>
                          <h2 className="mt-1 font-display text-[1.05rem] font-bold leading-snug text-white">
                            {item.title}
                          </h2>
                          <p className="mt-1.5 text-[0.88rem] leading-[1.65] text-white/[0.78]">
                            {item.body}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceAreasMarquee />

      <LocationSection />

      <section
        id="request-service"
        aria-label="Service request"
        className="relative scroll-mt-24 overflow-hidden bg-iso-soft-white py-8 sm:py-10 lg:py-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,44,86,0.06) 0%, rgba(20,44,86,0) 100%)',
          }}
        />
        <div className="shell relative">
          <ServiceRequestForm />
        </div>
      </section>
    </div>
  );
}
