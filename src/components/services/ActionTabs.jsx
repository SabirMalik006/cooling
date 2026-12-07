import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { toneOf } from './tone';

const KEYS = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];

/**
 * Accessible tab switcher used inside a service detail page.
 * Actions (installation / replacement / repair / tune-up) live here instead of
 * on their own routes, so each sub-service keeps one strong page.
 */
export default function ActionTabs({ actions = [], serviceLabel = '', tone = 'systems', reduced = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const rawId = useId();
  const baseId = `service-actions-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const styles = toneOf(tone);

  if (!actions.length) return null;

  const active = actions[Math.min(activeIndex, actions.length - 1)] || actions[0];
  const panelId = `${baseId}-panel`;
  const activeTabId = `${baseId}-tab-${active.id}`;

  const handleKeyDown = (event) => {
    if (!KEYS.includes(event.key)) return;

    event.preventDefault();
    let next = activeIndex;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (activeIndex + 1) % actions.length;
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (activeIndex - 1 + actions.length) % actions.length;
    }
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = actions.length - 1;

    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="overflow-hidden border border-navy/10 bg-white shadow-[0_28px_65px_-52px_rgba(20,44,86,0.75)]">
      <div className="border-b border-navy/10 bg-iso-soft-white/70 px-3 py-3 sm:px-4">
        <div
          role="tablist"
          aria-label={`${serviceLabel} service options`}
          onKeyDown={handleKeyDown}
          className="no-scrollbar flex gap-1 overflow-x-auto"
        >
          {actions.map((action, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={action.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${action.id}`}
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={`group inline-flex shrink-0 items-center gap-2 border px-3.5 py-2.5 font-display text-[0.62rem] font-semibold uppercase tracking-[0.13em] transition duration-200 sm:px-4 ${
                  isActive
                    ? `${styles.bg} border-transparent text-white shadow-[0_10px_24px_-16px_rgba(20,44,86,0.9)]`
                    : 'border-transparent text-navy/55 hover:border-navy/15 hover:bg-white hover:text-navy'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive ? 'bg-white/80' : styles.dot
                  }`}
                />
                {action.label}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active.id}
          id={panelId}
          role="tabpanel"
          aria-labelledby={activeTabId}
          tabIndex={0}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reduced ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="p-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-iso-orange sm:p-6"
        >
          <p className="max-w-[62ch] text-[0.92rem] leading-[1.75] text-iso-charcoal/75">
            {active.summary}
          </p>

          {active.includes?.length > 0 && (
            <div className="mt-5 border-t border-navy/10 pt-5">
              <p className="font-display text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-navy/50">
                What&apos;s included
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {active.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${styles.softBg} ${styles.text}`}
                    >
                      <Check className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
                    </span>
                    <span className="text-[0.84rem] leading-[1.6] text-iso-charcoal/70">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4">
            <p className="text-[0.78rem] leading-relaxed text-iso-charcoal/55">
              Scope is confirmed with you before any work begins.
            </p>
            <a
              href="#request-service"
              className={`font-display text-[0.6rem] font-semibold uppercase tracking-[0.16em] ${styles.text} transition hover:opacity-70`}
            >
              Request this service →
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
