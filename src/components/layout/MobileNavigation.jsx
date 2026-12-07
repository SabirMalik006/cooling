import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, Phone, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { serviceCategories } from '../../data/services';
import { getIcon } from '../ui/iconRegistry';
import { toneOf } from '../services/tone';
import useReducedMotion from '../../hooks/useReducedMotion';
import Button from '../ui/Button';

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function MobileNavigation({ open, onClose, activeHref }) {
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);

  useEffect(() => {
    if (!open) {
      setServicesOpen(false);
      setOpenCategory(null);
    }
  }, [open]);

  const goTo = (href) => (event) => {
    event.preventDefault();
    onClose();
    navigate(href);
  };

  const servicesActive = activeHref.startsWith('/services');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-nav"
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[70] bg-navy-deep px-6 pb-10 pt-6 xl:hidden"
          initial={reduced ? false : { opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -18 }}
          transition={{ duration: reduced ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-[0.68rem] font-semibold uppercase tracking-wide2 text-white/55">
              Navigation
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-white/60 hover:bg-white/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <motion.nav
            variants={reduced ? undefined : listVariants}
            initial={reduced ? false : 'hidden'}
            animate={reduced ? false : 'show'}
            className="mt-8 flex max-h-[58vh] flex-col gap-1 overflow-y-auto"
          >
            {siteConfig.navigation.map((item, index) => {
              if (item.href === '/services') {
                return (
                  <motion.div
                    key={item.href}
                    variants={reduced ? undefined : itemVariants}
                    className="border-b border-white/10"
                  >
                    <div className="flex items-center gap-4 py-3">
                      <span className="text-[0.65rem] font-semibold text-iso-orange">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setServicesOpen((value) => !value)}
                        aria-expanded={servicesOpen}
                        aria-controls="mobile-services-panel"
                        className="group flex flex-1 items-center justify-between gap-4 text-left font-display text-[1.4rem] font-bold tracking-mega text-white"
                      >
                        <span className="flex items-center gap-3">
                          <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                            {item.label}
                          </span>
                          {servicesActive && (
                            <span className="h-2 w-2 rounded-full bg-iso-blue" aria-hidden="true" />
                          )}
                        </span>
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition duration-300 ${
                            servicesOpen
                              ? 'rotate-180 border-white/45 bg-white/10 text-white'
                              : 'border-white/20 text-white/60'
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {servicesOpen && (
                        <motion.div
                          id="mobile-services-panel"
                          initial={reduced ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduced ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: reduced ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-4 pl-[2.1rem]">
                            <a
                              href="/services"
                              onClick={goTo('/services')}
                              className="group flex items-center justify-between gap-3 border border-white/10 bg-white/[0.04] px-3.5 py-2.5 font-display text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/75 transition hover:border-white/30 hover:text-white"
                            >
                              All services
                              <ArrowRight
                                className="h-3.5 w-3.5 text-iso-orange transition group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </a>

                            <ul className="mt-2">
                              {serviceCategories.map((category) => {
                                const Icon = getIcon(category.icon);
                                const styles = toneOf(category.tone);
                                const hasChildren = !category.leaf && category.children?.length > 0;
                                const isOpen = openCategory === category.id;

                                return (
                                  <li
                                    key={category.id}
                                    className="border-b border-white/[0.07] last:border-b-0"
                                  >
                                    <div className="flex items-center gap-1">
                                      <a
                                        href={category.href}
                                        onClick={goTo(category.href)}
                                        className="group flex min-w-0 flex-1 items-center gap-3 py-2.5 text-[0.88rem] font-medium text-white/70 transition hover:text-white"
                                      >
                                        <span
                                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] ${styles.text}`}
                                        >
                                          <Icon
                                            className="h-3.5 w-3.5"
                                            strokeWidth={1.9}
                                            aria-hidden="true"
                                          />
                                        </span>
                                        <span className="truncate">{category.label}</span>
                                      </a>

                                      {hasChildren && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setOpenCategory(isOpen ? null : category.id)
                                          }
                                          aria-expanded={isOpen}
                                          aria-label={`${isOpen ? 'Hide' : 'Show'} ${category.label} sub-services`}
                                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition duration-200 ${
                                            isOpen
                                              ? 'rotate-180 border-white/35 bg-white/10 text-white'
                                              : 'border-white/15 text-white/50 hover:border-white/35 hover:text-white'
                                          }`}
                                        >
                                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                                        </button>
                                      )}
                                    </div>

                                    <AnimatePresence initial={false}>
                                      {hasChildren && isOpen && (
                                        <motion.ul
                                          initial={reduced ? false : { height: 0, opacity: 0 }}
                                          animate={{ height: 'auto', opacity: 1 }}
                                          exit={reduced ? undefined : { height: 0, opacity: 0 }}
                                          transition={{ duration: reduced ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
                                          className="overflow-hidden pb-2 pl-10"
                                        >
                                          {(category.children || []).map((child) => (
                                            <li key={child.id}>
                                              <a
                                                href={`/services/${category.id}/${child.id}`}
                                                onClick={goTo(
                                                  `/services/${category.id}/${child.id}`,
                                                )}
                                                className="flex items-center gap-2 border-l border-white/10 py-1.5 pl-3 text-[0.8rem] leading-snug text-white/50 transition hover:border-iso-orange/60 hover:text-white"
                                              >
                                                {child.label}
                                              </a>
                                            </li>
                                          ))}
                                        </motion.ul>
                                      )}
                                    </AnimatePresence>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              }

              return (
                <motion.a
                  key={item.href}
                  href={item.href}
                  variants={reduced ? undefined : itemVariants}
                  onClick={goTo(item.href)}
                  data-active={activeHref === item.href}
                  className="group flex items-baseline gap-4 border-b border-white/10 py-3 font-display text-[1.4rem] font-bold tracking-mega text-white"
                >
                  <span className="text-[0.65rem] font-semibold text-iso-orange">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    {item.label}
                  </span>
                  {activeHref === item.href && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-iso-blue" aria-hidden="true" />
                  )}
                </motion.a>
              );
            })}
          </motion.nav>

          <motion.div
            variants={reduced ? undefined : itemVariants}
            initial={reduced ? false : 'hidden'}
            animate={reduced ? false : 'show'}
            className="mt-10 flex flex-col gap-3"
          >
            {siteConfig.phone && (
              <a
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
                aria-label={`Call ${siteConfig.name} at ${siteConfig.phone}`}
                className="group inline-flex items-center gap-3 self-start rounded-full border border-white/25 py-1.5 pl-1.5 pr-5 transition-colors hover:border-white/60 hover:bg-white/10"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-iso-orange text-white shadow-[0_6px_16px_-8px_rgba(244,90,10,0.9)] transition group-hover:bg-[#d44e06]">
                  <Phone className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="flex flex-col items-start leading-none">
                  <span className="text-[0.5rem] font-semibold uppercase tracking-[0.22em] text-white/55">
                    Call now
                  </span>
                  <span className="mt-1.5 font-display text-[0.82rem] font-bold tracking-[0.06em] text-white">
                    {siteConfig.phone}
                  </span>
                </span>
              </a>
            )}

            <Button
              href={siteConfig.cta.primary.href}
              onClick={onClose}
              variant="primary"
              className="rounded-full px-6 py-3.5"
            >
              {siteConfig.cta.primary.label}
            </Button>

            <p className="mt-1 text-sm leading-relaxed text-white/55">
              {siteConfig.address.line1}
              <br />
              {siteConfig.address.line2}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
