import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronRight,
  ClipboardList,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';

import useReveals from '../../animations/useReveals';
import useReducedMotion from '../../hooks/useReducedMotion';
import { siteConfig } from '../../data/siteConfig';
import { TONE_LABELS } from '../../data/services';
import { getIcon } from '../ui/iconRegistry';
import Button from '../ui/Button';
import ServiceRequestForm from '../layout/ServiceRequestForm';
import ActionTabs from './ActionTabs';
import { toneOf } from './tone';
import { serviceAlt, serviceImage } from './media';

const WHY_ISO = [
  {
    icon: ClipboardList,
    title: 'Diagnose first',
    body: 'We find the cause before recommending parts, repairs or replacement — no guesswork.',
  },
  {
    icon: Wrench,
    title: 'Right-sized work',
    body: 'The fix or install is matched to the space, its load and the equipment already in place.',
  },
  {
    icon: ShieldCheck,
    title: 'Local follow-through',
    body: 'Based in Millersville, MD and accountable for the work after the van leaves.',
  },
];

export default function ServiceDetailView({ parent, service }) {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  useReveals(rootRef, { reduced, start: 'top 85%' });

  const styles = toneOf(parent.tone);
  const Icon = getIcon(service.icon || parent.icon);
  const actions = service.actions || [];
  const includes = service.includes || [];
  const signs = service.signs || [];
  const isLeafCategory = service.id === parent.id;
  const siblings = (parent.children || []).filter((item) => item.id !== service.id);
  const phoneHref = siteConfig.phone
    ? `tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`
    : null;

  return (
    <div ref={rootRef}>
      {/* hero */}
      <section
        aria-labelledby="service-detail-heading"
        className="relative isolate overflow-hidden bg-iso-soft-white pb-12 pt-28 sm:pb-14 sm:pt-32 lg:pb-16 lg:pt-36"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background: `radial-gradient(65% 65% at 90% 10%, ${styles.glow}, transparent 60%), radial-gradient(50% 50% at 0% 100%, rgba(20,44,86,0.06), transparent 65%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(20,44,86,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(20,44,86,0.05) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'linear-gradient(180deg, black, transparent 82%)',
          }}
        />

        <div className="shell relative">
          <nav
            aria-label="Breadcrumb"
            className="fade-up flex flex-wrap items-center gap-2 text-[0.68rem] text-iso-charcoal/55"
          >
            <Link to="/" className="transition hover:text-navy">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-navy/25" aria-hidden="true" />
            <Link to="/services" className="transition hover:text-navy">
              Services
            </Link>
            <ChevronRight className="h-3 w-3 text-navy/25" aria-hidden="true" />
            {isLeafCategory ? (
              <span aria-current="page" className="font-semibold text-navy">
                {parent.label}
              </span>
            ) : (
              <>
                <Link to={parent.href} className="transition hover:text-navy">
                  {parent.label}
                </Link>
                <ChevronRight className="h-3 w-3 text-navy/25" aria-hidden="true" />
                <span aria-current="page" className="font-semibold text-navy">
                  {service.label}
                </span>
              </>
            )}
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div
                className={`fade-up inline-flex flex-wrap items-center gap-2 border px-3.5 py-1.5 font-display text-[0.56rem] font-semibold uppercase tracking-[0.16em] ${styles.chip}`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>{isLeafCategory ? 'HVAC service' : parent.label}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-current opacity-50" />
                <span>{TONE_LABELS[parent.tone]}</span>
              </div>

              <h1
                id="service-detail-heading"
                className="fade-up mt-5 max-w-[18ch] text-[clamp(1.95rem,4.6vw,3.55rem)] font-extrabold leading-[1.03] tracking-mega text-navy"
              >
                {service.label}
              </h1>

              <p className="fade-up mt-5 max-w-[54ch] text-[1rem] leading-[1.75] text-iso-charcoal/80">
                {service.summary}
              </p>
              {service.description && (
                <p className="fade-up mt-3 max-w-[58ch] text-[0.92rem] leading-[1.75] text-iso-charcoal/65">
                  {service.description}
                </p>
              )}

              <div className="fade-up mt-6 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-navy/10 bg-white px-3.5 py-1.5 font-display text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-navy/65">
                  {actions.length
                    ? `${actions.length} service options`
                    : 'Single service detail'}
                </span>
                <span className="rounded-full border border-navy/10 bg-white px-3.5 py-1.5 font-display text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-navy/65">
                  HVAC only
                </span>
                <span className="rounded-full border border-navy/10 bg-white px-3.5 py-1.5 font-display text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-navy/65">
                  Millersville, MD
                </span>
              </div>

              <div className="fade-up mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  href="#request-service"
                  variant="primary"
                  className="justify-center px-6 py-3.5 text-[0.72rem] tracking-[0.16em]"
                >
                  Request this service
                </Button>

                {phoneHref && siteConfig.phone && (
                  <a
                    href={phoneHref}
                    aria-label={`Call ${siteConfig.name} at ${siteConfig.phone}`}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full border border-navy/15 bg-white px-5 py-3.5 font-display text-[0.72rem] font-semibold uppercase tracking-[0.16em] leading-[1.2] text-navy/75 transition duration-300 hover:-translate-y-0.5 hover:border-iso-orange/50 hover:text-navy"
                  >
                    <Phone className="h-4 w-4 text-iso-orange" strokeWidth={1.9} aria-hidden="true" />
                    {siteConfig.phone}
                  </a>
                )}
              </div>
            </div>

            <div className="fade-up lg:col-span-5">
              <div className="relative overflow-hidden border border-navy/10 bg-white shadow-[0_34px_80px_-55px_rgba(20,44,86,0.7)]">
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r ${styles.accent}`}
                />

                <figure className="relative">
                  <img
                    src={serviceImage(parent.image)}
                    alt={serviceAlt(parent.image)}
                    width={1000}
                    height={625}
                    loading="lazy"
                    decoding="async"
                    className="h-44 w-full object-cover sm:h-52"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/25 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                    <span className="inline-flex items-center gap-2 border border-white/15 bg-navy-deep/70 px-2.5 py-1.5 font-display text-[0.54rem] font-semibold uppercase tracking-[0.16em] text-white/80 backdrop-blur-sm">
                      <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      {parent.shortLabel}
                    </span>
                    <span className="rounded-full border border-white/15 bg-navy-deep/60 px-2.5 py-1 font-display text-[0.54rem] font-semibold uppercase tracking-[0.14em] text-white/70 backdrop-blur-sm">
                      {TONE_LABELS[parent.tone]}
                    </span>
                  </figcaption>
                </figure>

                <div className="p-5 sm:p-6">
                  <p className="font-display text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-navy/45">
                    At a glance
                  </p>

                  <dl className="mt-3 divide-y divide-navy/10">
                    <div className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-[0.8rem] text-iso-charcoal/60">Service type</dt>
                      <dd className="font-display text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy">
                        {TONE_LABELS[parent.tone]}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-[0.8rem] text-iso-charcoal/60">Options</dt>
                      <dd className="font-display text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy">
                        {actions.length ? `${actions.length} available` : 'Direct service'}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-[0.8rem] text-iso-charcoal/60">Category</dt>
                      <dd className="text-right font-display text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy">
                        {parent.shortLabel}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-[0.8rem] text-iso-charcoal/60">Coverage</dt>
                      <dd className="font-display text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy">
                        MD · DC · VA
                      </dd>
                    </div>
                  </dl>

                  {phoneHref && siteConfig.phone && (
                    <a
                      href={phoneHref}
                      className="group mt-4 flex items-center gap-3 border border-navy/10 bg-iso-soft-white px-4 py-3 transition hover:border-navy/25 hover:bg-white"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-iso-orange text-white">
                        <Phone className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-iso-charcoal/50">
                          Talk to a technician
                        </span>
                        <span className="mt-0.5 block font-display text-[0.95rem] font-bold text-navy">
                          {siteConfig.phone}
                        </span>
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* body */}
      <section className="relative overflow-hidden bg-white py-12 sm:py-16">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-navy/10" />

        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <div className="fade-up">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="eyebrow text-iso-orange">
                      <span aria-hidden="true" className="h-px w-8 bg-iso-orange" />
                      <span className="text-navy/60">
                        {actions.length ? 'Service options' : 'What this covers'}
                      </span>
                    </div>
                    <h2 className="mt-3 max-w-[24ch] text-[clamp(1.4rem,2.8vw,2.1rem)] font-bold leading-[1.12] tracking-tight text-navy">
                      {actions.length
                        ? 'Choose the option that fits.'
                        : `What ${service.label} includes.`}
                    </h2>
                  </div>
                  {actions.length > 0 && (
                    <p className="max-w-[30ch] border-l-2 border-navy/15 pl-3 text-[0.8rem] leading-relaxed text-iso-charcoal/60">
                      Switch tabs to compare scope. Every option is confirmed with you before work
                      begins.
                    </p>
                  )}
                </div>

                <div className="mt-6">
                  {actions.length > 0 ? (
                    <ActionTabs
                      key={service.id}
                      actions={actions}
                      serviceLabel={service.label}
                      tone={parent.tone}
                      reduced={reduced}
                    />
                  ) : (
                    <div className="overflow-hidden border border-navy/10 bg-white shadow-[0_28px_65px_-52px_rgba(20,44,86,0.75)]">
                      <div className={`border-b border-navy/10 p-5 sm:p-6 ${styles.softBg}`}>
                        <p className="font-display text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-navy/55">
                          What&apos;s included
                        </p>
                        <p className="mt-2 max-w-[58ch] text-[0.9rem] leading-[1.7] text-iso-charcoal/70">
                          Every visit follows the same clear sequence: assess the system, explain
                          what we found, and complete the work with a tested finish.
                        </p>
                      </div>
                      <ul className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6">
                        {includes.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${styles.softBg} ${styles.text}`}
                            >
                              <Check className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
                            </span>
                            <span className="text-[0.86rem] leading-[1.6] text-iso-charcoal/70">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {signs.length > 0 && (
                <div className="fade-up mt-10">
                  <div className="relative overflow-hidden border border-navy/10 bg-iso-soft-white p-5 sm:p-6">
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${styles.accent}`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="max-w-[28ch] text-[clamp(1.3rem,2.4vw,1.75rem)] font-bold leading-[1.15] tracking-tight text-navy">
                        Signs you need {service.label}.
                      </h2>
                      <span className="rounded-full border border-navy/10 bg-white px-3 py-1 font-display text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-iso-charcoal/50">
                        When to call
                      </span>
                    </div>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {signs.map((sign) => (
                        <li
                          key={sign}
                          className="flex items-start gap-2.5 border border-navy/10 bg-white px-3.5 py-3"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`}
                          />
                          <span className="text-[0.83rem] leading-[1.6] text-iso-charcoal/70">
                            {sign}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-[0.78rem] leading-relaxed text-iso-charcoal/55">
                      More than one sound familiar? Request a visit and we&apos;ll confirm the cause
                      before recommending anything.
                    </p>
                  </div>
                </div>
              )}

              <div className="fade-up mt-10">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-iso-orange" />
                  <p className="font-display text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-navy/55">
                    Why ISO Mechanical
                  </p>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {WHY_ISO.map((item) => {
                    const WhyIcon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="border border-navy/10 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-[0_18px_40px_-30px_rgba(20,44,86,0.45)]"
                      >
                        <span className="grid h-9 w-9 place-items-center rounded-full border border-iso-orange/25 bg-iso-orange/10 text-iso-orange">
                          <WhyIcon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                        </span>
                        <h3 className="mt-3 font-display text-[0.98rem] font-bold leading-snug text-navy">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[0.82rem] leading-[1.65] text-iso-charcoal/65">
                          {item.body}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-5">
                <div className="relative overflow-hidden border border-navy/10 bg-navy-deep p-5 text-white shadow-[0_30px_70px_-48px_rgba(8,23,47,0.9)] sm:p-6">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-iso-orange to-iso-blue"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-iso-blue/20 blur-2xl"
                  />

                  <div className="relative">
                    <p className="font-display text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-iso-blue">
                      Talk to a technician
                    </p>
                    <p className="mt-1.5 text-[1.05rem] font-bold leading-snug text-white">
                      A real reply, not an autoresponder.
                    </p>

                    {phoneHref && siteConfig.phone && (
                      <a
                        href={phoneHref}
                        className="mt-4 flex items-center gap-3 border border-white/15 bg-white/[0.06] px-4 py-3 transition hover:border-white/35 hover:bg-white/10"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-iso-orange text-white">
                          <Phone className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-display text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-white/50">
                            Call now
                          </span>
                          <span className="mt-0.5 block font-display text-[1rem] font-bold text-white">
                            {siteConfig.phone}
                          </span>
                        </span>
                      </a>
                    )}

                    <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                      {[
                        'We confirm scope and timing before scheduling',
                        'Your ZIP is checked against the coverage area',
                        'Clear next steps after the visit',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[0.8rem] leading-relaxed text-white/65">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-iso-orange" strokeWidth={2.2} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      href="#request-service"
                      variant="primary"
                      className="mt-5 w-full justify-center px-5 py-3 text-[0.68rem] tracking-[0.15em]"
                    >
                      Request a visit
                    </Button>
                  </div>
                </div>

                {siblings.length > 0 && (
                  <div className="border border-navy/10 bg-white p-5 shadow-[0_20px_50px_-45px_rgba(20,44,86,0.6)]">
                    <p className="font-display text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-navy/45">
                      More in {parent.shortLabel}
                    </p>

                    <ul className="mt-3">
                      {siblings.map((item) => {
                        const SiblingIcon = getIcon(item.icon);
                        return (
                          <li key={item.id}>
                            <Link
                              to={`/services/${parent.id}/${item.id}`}
                              className="group flex items-center gap-3 border-b border-navy/10 py-2.5 last:border-b-0"
                            >
                              <span className={`grid h-8 w-8 shrink-0 place-items-center ${styles.softBg} ${styles.text}`}>
                                <SiblingIcon className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
                              </span>
                              <span className="min-w-0 flex-1 font-display text-[0.82rem] font-semibold leading-snug text-navy/75 transition group-hover:text-navy">
                                {item.shortLabel}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-navy/25 transition group-hover:translate-x-0.5 group-hover:text-navy/60" aria-hidden="true" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>

                    <Link
                      to={parent.href}
                      className={`mt-3 inline-flex items-center gap-1.5 font-display text-[0.58rem] font-semibold uppercase tracking-[0.16em] ${styles.text} transition hover:opacity-70`}
                    >
                      All {parent.shortLabel} services
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* full request form */}
      <section
        id="request-service"
        aria-labelledby="service-request-heading"
        className="relative scroll-mt-24 overflow-hidden bg-iso-soft-white py-12 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 50% at 100% 0%, rgba(7,133,214,0.07), transparent 60%), radial-gradient(45% 45% at 0% 100%, rgba(244,90,10,0.06), transparent 60%)',
          }}
        />
        <div className="shell relative">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="eyebrow text-iso-orange">
                <span aria-hidden="true" className="h-px w-8 bg-iso-orange" />
                <span className="text-navy/60">Request service</span>
              </div>
              <h2
                id="service-request-heading"
                className="mt-3 max-w-[26ch] text-[clamp(1.4rem,2.8vw,2.1rem)] font-bold leading-[1.12] tracking-tight text-navy"
              >
                Request {service.label}.
              </h2>
            </div>
            <p className="max-w-[40ch] border-l-2 border-navy/15 pl-3 text-[0.8rem] leading-relaxed text-iso-charcoal/60">
              Share the service, your ZIP and a few details so we can route the request correctly.
            </p>
          </div>

          <ServiceRequestForm />
        </div>
      </section>
    </div>
  );
}
