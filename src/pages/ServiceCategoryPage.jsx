import { useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight, Phone } from 'lucide-react';

import useReveals from '../animations/useReveals';
import useReducedMotion from '../hooks/useReducedMotion';
import { siteConfig } from '../data/siteConfig';
import {
  categoryServiceCount,
  findCategory,
  serviceCategories,
  TONE_LABELS,
} from '../data/services';
import { getIcon } from '../components/ui/iconRegistry';
import Button from '../components/ui/Button';
import ServiceCard from '../components/services/ServiceCard';
import ServiceDetailView from '../components/services/ServiceDetailView';
import { serviceAlt, serviceImage } from '../components/services/media';
import { toneOf } from '../components/services/tone';

export default function ServiceCategoryPage() {
  const { categorySlug } = useParams();
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  useReveals(rootRef, { reduced, start: 'top 88%', refreshKey: categorySlug });

  const parent = findCategory(categorySlug);

  if (!parent) {
    return <Navigate to="/services" replace />;
  }

  if (parent.leaf) {
    return <ServiceDetailView parent={parent} service={parent} />;
  }

  const children = parent.children || [];
  const styles = toneOf(parent.tone);
  const Icon = getIcon(parent.icon);
  const phoneHref = siteConfig.phone
    ? `tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`
    : null;
  const otherCategories = serviceCategories.filter((item) => item.id !== parent.id);
  const categoryIndex = serviceCategories.findIndex((item) => item.id === parent.id);

  return (
    <div ref={rootRef}>
      {/* hero */}
      <section
        aria-labelledby="service-category-heading"
        className="relative isolate overflow-hidden bg-navy-deep text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background: `radial-gradient(75% 95% at 5% 15%, ${styles.glow}, transparent 55%), radial-gradient(60% 80% at 100% 10%, rgba(7,133,214,0.22), transparent 55%), linear-gradient(160deg, #08172f 0%, #102446 45%, #142c56 100%)`,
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

        <div className="shell relative pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36">
          <nav
            aria-label="Breadcrumb"
            className="fade-up mb-7 flex flex-wrap items-center gap-2 text-[0.68rem] text-white/50"
          >
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/25" aria-hidden="true" />
            <Link to="/services" className="transition hover:text-white">
              Services
            </Link>
            <ChevronRight className="h-3 w-3 text-white/25" aria-hidden="true" />
            <span aria-current="page" className="font-semibold text-white/80">
              {parent.label}
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="eyebrow fade-up mb-5 inline-flex items-center gap-3 border border-white/20 bg-white/10 px-4 py-2 text-white/90 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)] backdrop-blur-sm">
                <Icon className="h-4 w-4 text-iso-orange" strokeWidth={1.9} aria-hidden="true" />
                {TONE_LABELS[parent.tone]} · Category {String(categoryIndex + 1).padStart(2, '0')}
              </div>

              <h1
                id="service-category-heading"
                className="reveal-line max-w-[18ch] text-[clamp(2rem,5vw,3.6rem)] font-extrabold leading-[1.04] tracking-mega text-white drop-shadow-[0_6px_24px_rgba(8,23,47,0.55)]"
              >
                <span>{parent.label}</span>
              </h1>

              <p className="fade-up mt-6 max-w-[54ch] text-[1rem] leading-[1.75] text-white/85 sm:text-[1.04rem]">
                {parent.summary}
              </p>
              {parent.description && (
                <p className="fade-up mt-3 max-w-[58ch] text-[0.92rem] leading-[1.75] text-white/60">
                  {parent.description}
                </p>
              )}

              <div className="fade-up mt-6 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-display text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-white/70">
                  {categoryServiceCount(parent)} sub-services
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-display text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-white/70">
                  {TONE_LABELS[parent.tone]}
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-display text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-white/70">
                  HVAC only
                </span>
              </div>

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
            </div>

            <div className="fade-up lg:col-span-5">
              <div className="relative overflow-hidden border border-white/15 bg-navy-ink/70 shadow-[0_34px_80px_-48px_rgba(0,0,0,0.8)]">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-iso-orange to-iso-blue"
                />
                <img
                  src={serviceImage(parent.image)}
                  alt={serviceAlt(parent.image)}
                  width={1000}
                  height={625}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-20"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-navy-ink/90 via-navy-deep/85 to-navy/80"
                />

                <div className="relative p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-display text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-iso-blue">
                      In this category
                    </p>
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-display text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-white/60">
                      {children.length} services
                    </span>
                  </div>

                  <ul className="mt-4 divide-y divide-white/10 border-t border-white/10">
                    {children.map((child) => {
                      const ChildIcon = getIcon(child.icon);
                      const optionCount = child.actions?.length || 0;

                      return (
                        <li key={child.id}>
                          <Link
                            to={`/services/${parent.id}/${child.id}`}
                            className="group flex items-center gap-3 py-3 transition duration-200 hover:text-white"
                          >
                            <span className="grid h-8 w-8 shrink-0 place-items-center border border-white/15 bg-white/[0.06] text-white/70 transition group-hover:text-white">
                              <ChildIcon className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-display text-[0.84rem] font-semibold leading-tight text-white/85 transition group-hover:text-white">
                                {child.label}
                              </span>
                              <span className="mt-0.5 block text-[0.58rem] uppercase tracking-[0.12em] text-white/35">
                                {optionCount ? `${optionCount} options` : 'Service detail'}
                              </span>
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 text-white/25 transition group-hover:translate-x-0.5 group-hover:text-white/70"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>

                  <p className="mt-4 border-t border-white/10 pt-3 text-[0.7rem] leading-relaxed text-white/40">
                    Open a sub-service to compare installation, replacement, repair and tune-up
                    options.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* sub-service grid */}
      <section
        aria-labelledby="category-grid-heading"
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
                <span className="text-navy/60">Sub-services</span>
              </div>
              <h2
                id="category-grid-heading"
                className="mt-4 max-w-[24ch] text-[clamp(1.5rem,3.2vw,2.35rem)] font-bold leading-[1.1] tracking-tight text-navy"
              >
                Explore {parent.label.toLowerCase()}.
              </h2>
            </div>
            <p className="fade-up max-w-[38ch] border-l-2 border-navy/15 pl-4 text-[0.84rem] leading-[1.7] text-iso-charcoal/65">
              Pick the sub-service closest to what the space is doing. Every page keeps the options
              in one place.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {children.map((child, index) => {
              const optionCount = child.actions?.length || 0;

              return (
                <ServiceCard
                  key={child.id}
                  to={`/services/${parent.id}/${child.id}`}
                  icon={child.icon}
                  label={child.label}
                  summary={child.summary}
                  tone={parent.tone}
                  index={index}
                  meta={optionCount ? `${optionCount} options` : 'Service detail'}
                  linkLabel="View service"
                />
              );
            })}
          </div>

          <div className="fade-up mt-10 border-t border-navy/10 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-navy/45">
                  Other categories
                </p>
                <p className="mt-1 text-[0.86rem] text-iso-charcoal/60">
                  Keep browsing, or send the symptom and we&apos;ll route it.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 font-display text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-iso-orange transition hover:text-navy"
              >
                All services
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {otherCategories.map((item) => {
                const OtherIcon = getIcon(item.icon);
                const itemStyles = toneOf(item.tone);

                return (
                  <Link
                    key={item.id}
                    to={item.href}
                    className={`group inline-flex items-center gap-2 border border-navy/10 bg-white px-3.5 py-2 font-display text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-navy/65 transition duration-200 hover:-translate-y-0.5 hover:text-navy ${itemStyles.hoverBorder}`}
                  >
                    <OtherIcon className={`h-3.5 w-3.5 ${itemStyles.text}`} strokeWidth={1.9} aria-hidden="true" />
                    {item.shortLabel}
                  </Link>
                );
              })}
            </div>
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
              Need help choosing the right {parent.shortLabel.toLowerCase()} service?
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
