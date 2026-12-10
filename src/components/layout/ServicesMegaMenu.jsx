import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';

import { serviceCategories, TONE_LABELS } from '../../data/services';
import { getIcon } from '../ui/iconRegistry';
import Button from '../ui/Button';
import { siteConfig } from '../../data/siteConfig';
import { toneOf } from '../services/tone';

/**
 * Desktop services mega-menu. Hover or keyboard-focus opens the panel; the
 * trigger still links to /services so a click always has a sensible result.
 */
export default function ServicesMegaMenu({
  href = '/services',
  label = 'Services',
  isActive = false,
  overHero = false,
}) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(serviceCategories[0].id);
  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const closeTimer = useRef(null);
  const ignoreFocusOpen = useRef(false);

  const active =
    serviceCategories.find((item) => item.id === activeId) || serviceCategories[0];
  const activeStyles = toneOf(active.tone);
  const ActiveIcon = getIcon(active.icon);

  const clearTimer = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = () => {
    if (ignoreFocusOpen.current) return;
    clearTimer();
    setOpen(true);
  };

  /** Close and return focus to the trigger without the focus reopening the menu. */
  const closeAndFocusTrigger = useCallback(() => {
    ignoreFocusOpen.current = true;
    setOpen(false);
    triggerRef.current?.focus();
    window.requestAnimationFrame(() => {
      ignoreFocusOpen.current = false;
    });
  }, []);

  const scheduleClose = () => {
    clearTimer();
    closeTimer.current = window.setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => () => clearTimer(), []);

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (event) => {
      if (event.key === 'Escape') closeAndFocusTrigger();
    };

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, closeAndFocusTrigger]);

  const handleTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      openMenu();
      window.requestAnimationFrame(() => {
        wrapperRef.current?.querySelector('[data-mega-category]')?.focus();
      });
    }

    if (event.key === 'Escape') setOpen(false);
  };

  const handleBlur = (event) => {
    if (!wrapperRef.current?.contains(event.relatedTarget)) setOpen(false);
  };

  const triggerClasses = `link-underline inline-flex h-10 items-center gap-1.5 font-display text-[0.72rem] font-semibold uppercase tracking-[0.13em] transition-colors duration-300 ${
    overHero
      ? isActive
        ? 'text-white'
        : 'text-white/80 hover:text-white'
      : isActive
        ? 'text-navy'
        : 'text-navy/65 hover:text-navy'
  }`;

  return (
    <div
      ref={wrapperRef}
      className="relative flex h-10 items-center"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
      onBlur={handleBlur}
    >
      <Link
        ref={triggerRef}
        to={href}
        data-active={isActive}
        aria-current={isActive ? 'page' : undefined}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="services-mega-menu"
        onFocus={openMenu}
        onKeyDown={handleTriggerKeyDown}
        onClick={() => setOpen(false)}
        className={triggerClasses}
      >
        {label}
        <ChevronDown
          className={`h-3 w-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          strokeWidth={2.2}
          aria-hidden="true"
        />
      </Link>

      {open && (
        <div
          id="services-mega-menu"
          className="fixed inset-x-0 top-[var(--header-h)] z-[55] px-4 pt-3 sm:px-6 lg:px-8 xl:px-12"
          onMouseEnter={clearTimer}
        >
          <div
            className="mx-auto w-full max-w-shell overflow-hidden rounded-2xl border border-white bg-gradient-to-br from-white via-white to-[#f5f8fc] text-navy shadow-[0_38px_90px_-42px_rgba(8,23,47,0.58)] ring-1 ring-navy/[0.06]"
            onKeyDown={(event) => {
              if (event.key === 'Escape') closeAndFocusTrigger();
            }}
          >
            <div className="grid lg:grid-cols-[minmax(0,21rem)_1fr]">
              {/* category rail */}
              <div className="border-b border-navy/10 bg-gradient-to-br from-[#f3f8fd] via-[#f8fafc] to-[#eef5fb] p-3 lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between gap-3 px-2 pb-2 pt-1">
                  <p className="font-display text-[0.54rem] font-bold uppercase tracking-[0.2em] text-iso-blue">
                    Service categories
                  </p>
                  <span className="rounded-full border border-iso-orange/20 bg-iso-pale-orange px-2 py-0.5 font-display text-[0.5rem] font-bold uppercase tracking-[0.12em] text-iso-orange shadow-sm">
                    {serviceCategories.length}
                  </span>
                </div>

                <ul className="space-y-0.5">
                  {serviceCategories.map((item) => {
                    const Icon = getIcon(item.icon);
                    const styles = toneOf(item.tone);
                    const selected = item.id === active.id;

                    return (
                      <li key={item.id}>
                        <Link
                          to={item.href}
                          data-mega-category
                          onMouseEnter={() => setActiveId(item.id)}
                          onFocus={() => setActiveId(item.id)}
                          onClick={() => setOpen(false)}
                          className={`flex items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 transition duration-200 ${
                            selected
                              ? `${styles.border} ${styles.softBg} shadow-[0_5px_16px_-12px_rgba(20,44,86,0.5)]`
                              : 'border-transparent hover:bg-white hover:shadow-sm'
                          }`}
                        >
                          <span
                            className={`grid h-8 w-8 shrink-0 place-items-center border ${
                              selected
                                ? `${styles.border} ${styles.bg} text-white shadow-sm`
                                : 'border-navy/10 bg-white text-navy/50 shadow-[0_2px_5px_-4px_rgba(20,44,86,0.3)]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              className={`block font-display text-[0.8rem] font-bold leading-tight transition-colors ${
                                selected ? 'text-navy' : 'text-navy/70'
                              }`}
                            >
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-[0.52rem] uppercase tracking-[0.12em] text-iso-charcoal/45">
                              {item.leaf
                                ? 'Single service'
                                : `${item.children?.length || 0} sub-services`}
                            </span>
                          </span>
                          <ArrowRight
                            className={`h-3 w-3 shrink-0 transition ${
                              selected ? styles.text : 'text-navy/20'
                            }`}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* detail panel */}
              <div className="flex min-h-[18rem] flex-col bg-gradient-to-br from-white via-white to-[#f7faff] p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-navy/10 pb-4">
                  <div className="flex items-start gap-3">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border ${activeStyles.softBorder} ${activeStyles.softBg} ${activeStyles.text} shadow-sm`}
                    >
                      <ActiveIcon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div>
                      <p className={`font-display text-[0.52rem] font-bold uppercase tracking-[0.18em] ${activeStyles.text}`}>
                        {TONE_LABELS[active.tone]}
                      </p>
                      <h3 className="mt-0.5 font-display text-[1.15rem] font-extrabold leading-tight tracking-tight text-navy">
                        {active.label}
                      </h3>
                    </div>
                  </div>

                  <Link
                    to={active.href}
                    onClick={() => setOpen(false)}
                    className={`inline-flex items-center gap-1.5 rounded-full border ${activeStyles.softBorder} ${activeStyles.softBg} px-3 py-1.5 font-display text-[0.56rem] font-bold uppercase tracking-[0.12em] ${activeStyles.text} transition hover:brightness-[0.97]`}
                  >
                    View category
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>

                <p className="mt-3 max-w-[58ch] text-[0.82rem] leading-[1.65] text-iso-charcoal/65">
                  {active.summary}
                </p>

                {active.leaf ? (
                  <div className={`mt-4 rounded-xl border ${activeStyles.softBorder} bg-gradient-to-br from-white to-iso-soft-white p-4 shadow-sm`}>
                    <p className="text-[0.78rem] leading-[1.65] text-iso-charcoal/65">
                      {active.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {active.includes?.slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className={`rounded-full border ${activeStyles.softBorder} ${activeStyles.softBg} px-2.5 py-1 text-[0.64rem] leading-snug text-iso-charcoal/70`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <ul className="mt-4 grid flex-1 auto-rows-fr gap-2 sm:grid-cols-2">
                    {(active.children || []).map((child) => {
                      const ChildIcon = getIcon(child.icon);
                      const options = child.actions?.length || 0;

                      return (
                        <li key={child.id}>
                          <Link
                            to={`/services/${active.id}/${child.id}`}
                            onClick={() => setOpen(false)}
                            className={`group flex h-full items-center gap-4 rounded-xl border ${activeStyles.softBorder} ${activeStyles.softBg} p-4 shadow-[0_8px_24px_-20px_rgba(20,44,86,0.35)] transition duration-200 ${activeStyles.hoverBorder} hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_14px_28px_-20px_rgba(20,44,86,0.42)]`}
                          >
                            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border ${activeStyles.softBorder} bg-white ${activeStyles.text} shadow-sm transition ${activeStyles.hoverText}`}>
                              <ChildIcon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className={`block font-display text-[0.88rem] font-bold leading-tight text-navy transition ${activeStyles.hoverText}`}>
                                {child.label}
                              </span>
                              <span className="mt-1 block text-[0.7rem] leading-snug text-iso-charcoal/60">
                                {options ? `${options} options` : 'Service detail'}
                              </span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>

            {/* footer strip */}
            <div className="flex flex-col gap-3 border-t border-white/10 bg-gradient-to-r from-navy-ink via-navy to-[#1a3a6e] px-5 py-3 text-white sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[0.76rem] leading-relaxed text-white/70">
                <span className="font-semibold text-white">Not sure what you need?</span>{' '}
                Describe the symptom and we&apos;ll route the request.
              </p>
              <div className="flex shrink-0 items-center gap-2.5">
                {siteConfig.phone && (
                  <a
                    href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-1.5 font-display text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-white/75 transition hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-iso-orange" strokeWidth={2} aria-hidden="true" />
                    {siteConfig.phone}
                  </a>
                )}
                <Button
                  href="/contact-us"
                  variant="primary"
                  className="px-4 py-2.5 text-[0.58rem] tracking-[0.14em]"
                  onClick={() => setOpen(false)}
                >
                  Schedule service
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
