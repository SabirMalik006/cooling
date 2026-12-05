import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react';

import { siteConfig } from '../../data/siteConfig';
import { hq } from '../../data/serviceAreas';
import SectionHeading from '../ui/SectionHeading';

const FULL_ADDRESS = `${siteConfig.address.line1}, ${siteConfig.address.line2}`;
const ADDRESS_QUERY = encodeURIComponent(FULL_ADDRESS);
const MAP_EMBED = `https://www.google.com/maps?q=${ADDRESS_QUERY}&z=15&output=embed`;
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${ADDRESS_QUERY}`;

const NEARBY = ['Glen Burnie', 'Severna Park', 'Annapolis'];

export default function LocationSection() {
  const phoneHref = siteConfig.phone ? `tel:${siteConfig.phone.replace(/[^\d+]/g, '')}` : null;

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-iso-ice/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-iso-orange/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(20,44,86,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(20,44,86,0.6) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(60% 60% at 50% 0%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(60% 60% at 50% 0%, black, transparent)',
        }}
      />

      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col lg:col-span-5">
            <SectionHeading
              as="h2"
              align="left"
              id="location-heading"
              eyebrow="Our location"
              lines={['Find Us Easily']}
              lead={`We’re based in ${hq.city}, ${hq.state} — minutes from Glen Burnie, Severna Park and Annapolis. Visits are by appointment, so call ahead and we’ll confirm a time that works.`}
              className="max-w-[32rem]"
            />

            <div className="fade-up relative mt-8 overflow-hidden rounded-xl border border-navy/10 bg-white shadow-[0_28px_65px_-50px_rgba(20,44,86,0.75)]">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-iso-orange via-iso-orange/60 to-iso-blue"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 bg-gradient-to-r from-iso-soft-white to-white px-6 py-4 sm:px-7">
                <span className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-iso-orange shadow-[0_12px_26px_-16px_rgba(244,90,10,0.9)]">
                    <MapPin className="h-5 w-5 text-white" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-navy">
                      {hq.label}
                    </span>
                    <span className="mt-0.5 block text-[0.7rem] text-iso-charcoal/60">
                      {hq.city}, {siteConfig.address.stateAbbr} {siteConfig.address.postalCode}
                    </span>
                  </span>
                </span>
                <span className="rounded-full border border-navy/12 bg-white px-3.5 py-1.5 font-display text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
                  Anne Arundel County
                </span>
              </div>

              <div className="relative px-6 py-6 sm:px-7">
                <p className="font-display text-[1.6rem] font-extrabold leading-none tracking-tight text-navy sm:text-[1.8rem]">
                  {siteConfig.address.line1}
                </p>
                <p className="mt-2 font-display text-[1.05rem] font-bold text-iso-charcoal/80">
                  {siteConfig.address.line2}
                </p>

                <p className="mt-4 flex items-start gap-2.5 rounded-lg bg-iso-soft-white px-4 py-3 text-[0.82rem] leading-relaxed text-iso-charcoal/70">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-iso-orange" />
                  {hq.note}
                </p>

                <div className="mt-5 grid gap-5 border-t border-navy/10 pt-5 sm:grid-cols-2">
                  <div>
                    <p className="font-display text-[0.56rem] font-semibold uppercase tracking-wide2 text-navy/50">
                      Visits
                    </p>
                    <p className="mt-2 flex items-center gap-2 font-display text-[0.92rem] font-bold text-navy">
                      <Clock3 className="h-4 w-4 shrink-0 text-iso-blue" strokeWidth={1.9} aria-hidden="true" />
                      By appointment only
                    </p>
                  </div>
                  <div className="sm:border-l sm:border-navy/10 sm:pl-5">
                    <p className="font-display text-[0.56rem] font-semibold uppercase tracking-wide2 text-navy/50">
                      Minutes from
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {NEARBY.map((town) => (
                        <span
                          key={town}
                          className="rounded-full border border-navy/12 bg-iso-soft-white px-3 py-1.5 text-[0.74rem] font-semibold text-navy/75 transition duration-300 hover:border-iso-orange/50 hover:bg-white hover:text-navy"
                        >
                          {town}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {phoneHref && siteConfig.phone && (
                  <a
                    href={phoneHref}
                    className="btn-outline-dark mt-6 inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap sm:w-auto"
                  >
                    <Phone className="h-4 w-4 text-iso-orange" strokeWidth={1.9} aria-hidden="true" />
                    {siteConfig.phone}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="fade-up flex lg:col-span-7">
            <div className="flex w-full flex-col overflow-hidden rounded-lg border border-navy/10 bg-white p-2 shadow-[0_30px_70px_-50px_rgba(20,44,86,0.85)] sm:p-3">
              <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-2.5 pt-1 sm:px-3">
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-iso-orange motion-safe:animate-pulse" />
                  <p className="font-display text-[0.6rem] font-semibold uppercase tracking-wide2 text-navy/60">
                    {siteConfig.name} · {hq.city}
                  </p>
                </span>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 font-display text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-navy/60 transition hover:text-iso-orange"
                >
                  Open in Maps
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="relative min-h-[18rem] flex-1 overflow-hidden rounded-sm bg-iso-ice">
                <iframe
                  title={`Google Map showing ${siteConfig.name} at ${FULL_ADDRESS}`}
                  src={MAP_EMBED}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />

                <div className="pointer-events-none absolute bottom-3 left-3 max-w-[15rem] border border-navy/10 bg-white/95 px-3.5 py-2.5 shadow-[0_18px_40px_-28px_rgba(20,44,86,0.9)] backdrop-blur-sm">
                  <p className="flex items-center gap-2 font-display text-[0.54rem] font-semibold uppercase tracking-[0.18em] text-iso-orange">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {hq.label}
                  </p>
                  <p className="mt-1 text-[0.74rem] leading-snug text-navy">
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
