import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Phone } from 'lucide-react';

import useReveals from '../animations/useReveals';
import useReducedMotion from '../hooks/useReducedMotion';
import { siteConfig } from '../data/siteConfig';
import {
  categoryServiceCount,
  serviceCategories,
  TONE_LABELS,
  totalServiceCount,
} from '../data/services';
import { getIcon } from '../components/ui/iconRegistry';
import Button from '../components/ui/Button';
import ServiceCard from '../components/services/ServiceCard';
import { toneOf } from '../components/services/tone';

const PROCESS = [
  {
    title: 'Assess the system',
    body: 'We look at the equipment, the space and the way air actually moves before recommending anything.',
  },
  {
    title: 'Explain the options',
    body: 'You get the cause, the scope and the realistic choices — in plain language, not a parts list.',
  },
  {
    title: 'Complete and test',
    body: 'The work is finished, tested and documented, with a clear note on what to watch next.',
  },
];

export default function ServicesPage() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  useReveals(rootRef, { reduced, start: 'top 88%' });

  const phoneHref = siteConfig.phone
    ? `tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`
    : null;

  return (
    <div ref={rootRef}>
      {/* hero */}
      <section
        aria-labelledby="services-page-heading"
        className="relative isolate overflow-hidden bg-navy-deep text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(80% 100% at 5% 15%, rgba(244,90,10,0.24), transparent 55%), radial-gradient(60% 80% at 100% 10%, rgba(7,133,214,0.28), transparent 55%), linear-gradient(160deg, #08172f 0%, #102446 45%, #142c56 100%)',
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

        <div className="shell relative pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36">
          <nav
            aria-label="Breadcrumb"
            className="fade-up mb-7 flex items-center gap-2 text-[0.68rem] text-white/50"
          >
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/25" aria-hidden="true" />
            <span aria-current="page" className="font-semibold text-white/80">
              Services
            </span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="eyebrow fade-up mb-5 inline-flex items-center gap-3 border border-white/20 bg-white/10 px-4 py-2 text-white/90 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)] backdrop-blur-sm">
                <span aria-hidden="true" className="h-px w-7 bg-iso-orange" />
                HVAC Services
              </div>

              <h1
                id="services-page-heading"
                className="max-w-[20ch] text-[clamp(2rem,5vw,3.7rem)] font-extrabold leading-[1.04] tracking-mega text-white drop-shadow-[0_6px_24px_rgba(8,23,47,0.55)]"
              >
                <span className="reveal-line block">
                  <span className="text-white">Heating, cooling</span>
                </span>
                <span className="reveal-line mt-1 block">
                  <span className="text-iso-orange drop-shadow-[0_2px_12px_rgba(244,90,10,0.35)]">
                    and cleaner air.
                  </span>
                </span>
              </h1>

              <p className="fade-up mt-6 max-w-[54ch] text-[1rem] leading-[1.75] text-white/85 sm:text-[1.04rem]">
                Every service on this page is HVAC — no plumbing, no electrical, no side quests.
                Browse the seven categories, open a sub-service, and compare the installation,
                replacement, repair and tune-up options inside it.
              </p>

              <div className="fade-up mt-7 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  href="/contact-us"
                  variant="primary"
                  className="justify-center px-6 py-3.5 text-[0.72rem] tracking-[0.16em]"
                >
                  {siteConfig.cta.primary.label}
                </Button>

                {phoneHref && siteConfig.phone && (
                  <a
                    href={phoneHref}
                    aria-label={`Call ${siteConfig.name} at ${siteConfig.phone}`}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 font-display text-[0.72rem] font-semibold uppercase tracking-[0.16em] leading-[1.2] text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/[0.16]"
                  >
                    <Phone className="h-4 w-4 text-iso-orange" strokeWidth={1.9} aria-hidden="true" />
                    {siteConfig.phone}
                  </a>
                )}
              </div>

              <div className="fade-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                <span className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.04] px-3 py-1.5 font-display text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-white/75">
                  <span className="text-iso-orange">{totalServiceCount}</span>
                  <span className="text-white/50">Service pages</span>
                </span>
                {Object.entries(TONE_LABELS).map(([key, label]) => (
                  <span
                    key={key}
                    className="inline-flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.14em] text-white/50"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        key === 'cooling'
                          ? 'bg-iso-blue'
                          : key === 'heating'
                            ? 'bg-iso-orange'
                            : 'bg-white/70'
                      }`}
                    />
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="fade-up lg:col-span-5">
              <div className="relative overflow-hidden border border-white/15 bg-white/[0.07] shadow-[0_34px_80px_-48px_rgba(0,0,0,0.75)] backdrop-blur-md">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-iso-orange to-iso-blue"
                />

                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
                  <p className="font-display text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-iso-blue">
                    Service index
                  </p>
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-display text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-white/60">
                    7 categories
                  </span>
                </div>

                <ul className="divide-y divide-white/10">
                  {serviceCategories.map((item, index) => {
                    const Icon = getIcon(item.icon);
                    const styles = toneOf(item.tone);

                    return (
                      <li key={item.id}>
                        <Link
                          to={item.href}
                          className="group flex items-center gap-3 px-5 py-3 transition duration-200 hover:bg-white/[0.07]"
                        >
                          <span className="font-display text-[0.55rem] font-semibold tracking-[0.12em] text-white/30">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="grid h-8 w-8 shrink-0 place-items-center border border-white/15 bg-white/[0.06] text-white/75 transition group-hover:text-white">
                            <Icon className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-[0.84rem] font-semibold leading-tight text-white/85 transition group-hover:text-white">
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-[0.62rem] uppercase tracking-[0.12em] text-white/35">
                              {item.leaf
                                ? 'Single service'
                                : `${categoryServiceCount(item)} sub-services`}
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot} opacity-80`}
                          />
                          <ArrowRight
                            className="h-3.5 w-3.5 shrink-0 text-white/25 transition group-hover:translate-x-0.5 group-hover:text-white/70"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="border-t border-white/10 bg-white/[0.03] px-5 py-3">
                  <p className="text-[0.72rem] leading-relaxed text-white/45">
                    Not sure which one fits?{' '}
                    <Link to="/contact-us" className="font-semibold text-iso-orange transition hover:text-white">
                      Describe the issue
                    </Link>{' '}
                    and we&apos;ll route it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* category grid */}
      <section
        aria-labelledby="services-grid-heading"
        className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 50% at 100% 0%, rgba(7,133,214,0.06), transparent 60%), radial-gradient(45% 45% at 0% 100%, rgba(244,90,10,0.05), transparent 60%)',
          }}
        />
        <div className="shell relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="fade-up">
              <div className="eyebrow text-iso-orange">
                <span aria-hidden="true" className="h-px w-8 bg-iso-orange" />
                <span className="text-navy/60">Browse by category</span>
              </div>
              <h2
                id="services-grid-heading"
                className="mt-4 max-w-[24ch] text-[clamp(1.5rem,3.2vw,2.4rem)] font-bold leading-[1.1] tracking-tight text-navy"
              >
                Seven ways we keep a building comfortable.
              </h2>
            </div>
            <p className="fade-up max-w-[38ch] border-l-2 border-navy/15 pl-4 text-[0.84rem] leading-[1.7] text-iso-charcoal/65">
              Each category opens into the sub-services inside it, with the available options shown
              as tabs on the detail page.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {serviceCategories.map((item, index) => (
              <ServiceCard
                key={item.id}
                to={item.href}
                icon={item.icon}
                label={item.label}
                summary={item.summary}
                tone={item.tone}
                index={index}
                meta={
                  item.leaf
                    ? 'Single service'
                    : `${categoryServiceCount(item)} sub-services`
                }
                linkLabel={item.leaf ? 'View service' : 'View category'}
              />
            ))}

            <Link
              to="/contact-us"
              style={{ transitionDelay: `${serviceCategories.length * 55}ms` }}
              className="fade-up group relative flex h-full flex-col justify-between overflow-hidden border border-navy/15 bg-navy-deep p-5 text-white shadow-[0_18px_45px_-42px_rgba(20,44,86,0.8)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-38px_rgba(20,44,86,0.8)] sm:p-6"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-iso-orange to-iso-blue"
              />
              <div>
                <span className="grid h-12 w-12 place-items-center border border-white/15 bg-white/[0.06] text-iso-orange">
                  <Phone className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[1.18rem] font-bold leading-[1.15] tracking-tight text-white">
                  Not sure what you need?
                </h3>
                <p className="mt-2.5 text-[0.88rem] leading-[1.7] text-white/60">
                  Describe the symptom and we&apos;ll point you to the right service before anything
                  is scheduled.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 border-t border-white/10 pt-4 font-display text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-iso-orange">
                Talk to a technician
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* process */}
      <section className="relative overflow-hidden bg-iso-soft-white py-14 sm:py-16">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-navy/10" />
        <div className="shell relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="fade-up">
              <div className="eyebrow text-iso-blue">
                <span aria-hidden="true" className="h-px w-8 bg-iso-blue" />
                <span className="text-navy/60">How a visit works</span>
              </div>
              <h2 className="mt-4 max-w-[24ch] text-[clamp(1.45rem,3vw,2.15rem)] font-bold leading-[1.12] tracking-tight text-navy">
                One visit, a clear sequence.
              </h2>
            </div>
            <p className="fade-up max-w-[36ch] border-l-2 border-iso-orange/70 pl-4 text-[0.84rem] leading-[1.7] text-iso-charcoal/65">
              The same rhythm for a repair, a replacement or a maintenance check — so nothing gets
              skipped.
            </p>
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
            {PROCESS.map((step, index) => (
              <li
                key={step.title}
                className="fade-up relative overflow-hidden border border-navy/10 bg-white p-5 sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-3 font-display text-[3.4rem] font-extrabold leading-none tracking-tight text-navy/[0.05]"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-iso-orange/30 bg-iso-orange/10 font-display text-[0.62rem] font-bold text-iso-orange">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-[1.05rem] font-bold leading-snug text-navy">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[0.85rem] leading-[1.7] text-iso-charcoal/65">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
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
              Start with the symptom. We&apos;ll find the service.
            </h2>
            <p className="fade-up max-w-[46ch] text-[0.92rem] leading-relaxed text-iso-charcoal/65">
              Tell us what the space is doing — warm air, weak airflow, a noise, a moisture problem
              — and we&apos;ll confirm the right next step.
            </p>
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
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-navy/15 bg-white px-5 py-3 font-display text-[0.72rem] font-semibold uppercase tracking-[0.16em] leading-[1.2] text-navy/75 transition duration-300 hover:-translate-y-0.5 hover:border-iso-orange/50 hover:text-navy"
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
