import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { getIcon } from '../ui/iconRegistry';
import { toneOf } from './tone';

/**
 * Reusable service card for the services index and category pages.
 * The whole card is a single link so hover, focus and touch all target the
 * same destination.
 */
export default function ServiceCard({
  to,
  icon,
  label,
  summary,
  tone = 'systems',
  meta,
  index = 0,
  linkLabel = 'View service',
  className = '',
}) {
  const styles = toneOf(tone);
  const Icon = getIcon(icon);
  const delay = `${Math.min(index, 9) * 55}ms`;

  return (
    <Link
      to={to}
      aria-label={`${label} — ${linkLabel}`}
      style={{ transitionDelay: delay }}
      className={`fade-up group relative flex h-full flex-col overflow-hidden border border-navy/10 bg-white p-5 shadow-[0_18px_45px_-42px_rgba(20,44,86,0.65)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-38px_rgba(20,44,86,0.5)] sm:p-6 ${styles.hoverBorder} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${styles.accent}`}
      />

      <div className="flex items-start justify-between gap-4">
        <span
          className={`grid h-12 w-12 shrink-0 place-items-center border ${styles.softBorder} ${styles.softBg} ${styles.text} transition duration-300 group-hover:scale-105`}
        >
          <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </span>

        {meta ? (
          <span className="rounded-full border border-navy/10 bg-iso-soft-white px-3 py-1 font-display text-[0.54rem] font-semibold uppercase tracking-[0.14em] text-iso-charcoal/55">
            {meta}
          </span>
        ) : null}
      </div>

      <h3 className="mt-5 text-[1.18rem] font-bold leading-[1.15] tracking-tight text-navy">
        {label}
      </h3>
      <p className="mt-2.5 flex-1 text-[0.88rem] leading-[1.7] text-iso-charcoal/70">
        {summary}
      </p>

      <span
        className={`mt-5 inline-flex items-center gap-2 border-t border-navy/10 pt-4 font-display text-[0.6rem] font-semibold uppercase tracking-[0.16em] ${styles.text}`}
      >
        {linkLabel}
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2}
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
