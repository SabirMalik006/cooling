import { useState } from 'react';
import { Send, Clock, Wrench, MapPin, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { coverageRegions } from '../../data/serviceAreas';
import { activeServices, flatServices } from '../../data/services';

const SERVICE_GROUPS = [
  {
    label: 'Service categories',
    options: activeServices.map((service) => ({
      value: service.id,
      label: service.label,
    })),
  },
  {
    label: 'Specific services',
    options: flatServices
      .filter((service) => service.categoryId !== service.id)
      .map((service) => ({
        value: service.href,
        label: `${service.categoryLabel} — ${service.label}`,
      })),
  },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_RE = /^[A-Za-z][A-Za-z .'-]*$/;

const INPUT_BASE =
  'w-full rounded-md border px-4 py-2.5 text-[0.92rem] text-navy placeholder:text-navy/30 transition duration-200 focus:outline-none focus:ring-2';
const INPUT_OK =
  'border-navy/15 bg-iso-soft-white/50 focus:border-iso-orange focus:bg-white focus:ring-iso-orange/20';
const INPUT_BAD =
  'border-red-400 bg-red-50/50 focus:border-red-500 focus:bg-white focus:ring-red-200';

function Field({ id, label, optional, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-display text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-navy/55"
      >
        {label}{' '}
        {optional ? (
          <span className="normal-case tracking-normal text-navy/35">(optional)</span>
        ) : (
          <span className="text-iso-orange">*</span>
        )}
      </label>
      {children}
      {error ? (
        <p className="flex items-center gap-1.5 text-[0.74rem] font-medium text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ServiceRequestForm() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    zipcode: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const validate = (field, value) => {
    switch (field) {
      case 'name': {
        if (!value.trim()) return 'Please enter your name.';
        if (!NAME_RE.test(value.trim())) return 'Letters only — no numbers or symbols.';
        if (value.trim().length < 2) return 'Name looks too short.';
        return '';
      }
      case 'email': {
        if (!value.trim()) return 'Please enter your email.';
        if (!EMAIL_RE.test(value.trim())) return 'Enter a valid email, e.g. you@example.com.';
        return '';
      }
      case 'phone': {
        if (!value.trim()) return 'Please enter your phone number.';
        const digits = value.replace(/\D/g, '');
        if (digits.length < 10) return 'Enter at least 10 digits, e.g. (410) 555-0198.';
        if (digits.length > 15) return 'That number looks too long.';
        return '';
      }
      case 'zipcode': {
        if (!value.trim()) return 'Please enter your ZIP code.';
        if (!/^\d{5}$/.test(value.trim())) return 'ZIP code must be exactly 5 digits.';
        return '';
      }
      case 'service': {
        if (!value) return 'Please select a service.';
        return '';
      }
      default:
        return '';
    }
  };

  const sanitize = (field, raw) => {
    if (field === 'name') return raw.replace(/[^A-Za-z .'-]/g, '');
    if (field === 'phone') return raw.replace(/[^\d()+\-. ]/g, '').slice(0, 20);
    if (field === 'zipcode') return raw.replace(/\D/g, '').slice(0, 5);
    if (field === 'email') return raw.replace(/\s/g, '');
    return raw;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    const clean = sanitize(name, value);
    setValues((prev) => ({ ...prev, [name]: clean }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev, [name]: validate(name, clean) };
      if (!next[name]) delete next[name];
      return next;
    });
    if (status === 'submitted') setStatus('idle');
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    const error = validate(name, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (error) next[name] = error;
      else delete next[name];
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    Object.entries(values).forEach(([field, value]) => {
      if (field === 'message') return;
      const error = validate(field, value);
      if (error) nextErrors[field] = error;
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = document.getElementById(`request-${Object.keys(nextErrors)[0]}`);
      if (first) first.focus();
      return;
    }
    setStatus('submitted');
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
      {/* Left: context */}
      <aside className="lg:col-span-4">
        <div className="flex h-full flex-col overflow-hidden border border-navy/10 bg-white shadow-[0_24px_60px_-48px_rgba(20,44,86,0.6)]">
          <div className="relative overflow-hidden bg-navy-deep px-6 py-5 text-white sm:px-7">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-iso-orange to-iso-blue"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-iso-blue/25 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-iso-orange/20 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                backgroundSize: '34px 34px',
              }}
            />

            <div className="relative">
              <p className="font-display text-[0.58rem] font-semibold uppercase tracking-wide2 text-iso-blue">
                Request Service
              </p>
              <h2 className="mt-1.5 text-[1.35rem] font-bold leading-tight text-white sm:text-[1.5rem]">
                Tell us what your space needs
              </h2>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-white/75">
                Share a few details and we’ll follow up with clear next steps — no autoresponders,
                no guesswork.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-iso-orange" aria-hidden="true" />
                  Heating
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-iso-blue" aria-hidden="true" />
                  Cooling
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
                  Systems
                </span>
              </div>
            </div>
          </div>

          <ul className="flex flex-1 flex-col divide-y divide-navy/10 px-6 sm:px-7">
            <li className="flex items-start gap-3 py-3.5">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-iso-blue/10 ring-1 ring-iso-blue/20">
                <Phone className="h-4 w-4 text-iso-blue" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-[0.56rem] font-semibold uppercase tracking-wide2 text-navy/50">
                  Phone &amp; email
                </p>
                {siteConfig.phone || siteConfig.email ? (
                  <div className="mt-1">
                    {siteConfig.phone && (
                      <a
                        href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}
                        className="block font-display text-[1.05rem] font-bold text-navy transition hover:text-iso-orange"
                      >
                        {siteConfig.phone}
                      </a>
                    )}
                    {siteConfig.email && (
                      <span className="block text-[0.85rem] text-iso-charcoal/70">
                        {siteConfig.email}
                      </span>
                    )}
                  </div>
                ) : (
                  <p className="mt-1 text-[0.8rem] leading-relaxed text-iso-charcoal/60">
                    To be published as soon as confirmed.
                  </p>
                )}
              </div>
            </li>
            <li className="flex items-start gap-3 py-3.5">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-iso-orange/10 ring-1 ring-iso-orange/20">
                <Clock className="h-4 w-4 text-iso-orange" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-[0.56rem] font-semibold uppercase tracking-wide2 text-navy/50">
                  What to expect
                </p>
                <p className="mt-1 font-display text-[0.95rem] font-bold leading-snug text-navy">
                  A real reply, not an autoresponder
                </p>
                <p className="mt-0.5 text-[0.8rem] leading-relaxed text-iso-charcoal/60">
                  We confirm scope and timing with you first.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 py-3.5">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy/5 ring-1 ring-navy/10">
                <MapPin className="h-4 w-4 text-navy" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-[0.56rem] font-semibold uppercase tracking-wide2 text-navy/50">
                  Service area
                </p>
                <p className="mt-1 font-display text-[0.9rem] font-bold leading-snug text-navy">
                  {coverageRegions.map((region, index) => (
                    <span key={region.label}>
                      {index > 0 && <span className="text-navy/30"> · </span>}
                      {region.label}
                    </span>
                  ))}
                </p>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-iso-charcoal/60">
                  Share your ZIP so we can confirm coverage.
                </p>
              </div>
            </li>
          </ul>

          <div className="border-t border-navy/10 bg-iso-soft-white px-6 py-3.5 sm:px-7">
            <p className="text-[0.76rem] leading-relaxed text-iso-charcoal/65">
              Prefer to talk? Call us directly — we&apos;ll answer, confirm your ZIP, and lock in a
              time.
            </p>
          </div>
        </div>
      </aside>

      {/* Right: form */}
      <div className="flex flex-col lg:col-span-8">
        <div className="flex flex-1 flex-col border border-navy/10 bg-white p-5 shadow-[0_30px_70px_-45px_rgba(20,44,86,0.55)] sm:p-6 lg:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-navy/10 pb-4">
            <div>
              <p className="font-display text-[0.58rem] font-semibold uppercase tracking-wide2 text-iso-blue">
                Service request form
              </p>
              <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-iso-charcoal/65">
                All fields marked with <span className="text-iso-orange">*</span> are required so
                we can route your request correctly.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-iso-orange/30 bg-iso-orange/5 px-3.5 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-iso-orange">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              Fast response
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            <Field id="request-name" label="Name" error={errors.name}>
              <input
                id="request-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.name)}
                className={`${INPUT_BASE} ${errors.name ? INPUT_BAD : INPUT_OK}`}
              />
            </Field>

            <Field id="request-email" label="Email" error={errors.email}>
              <input
                id="request-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.email)}
                className={`${INPUT_BASE} ${errors.email ? INPUT_BAD : INPUT_OK}`}
              />
            </Field>

            <Field id="request-phone" label="Phone number" error={errors.phone}>
              <input
                id="request-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="(410) 555-0198"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.phone)}
                className={`${INPUT_BASE} ${errors.phone ? INPUT_BAD : INPUT_OK}`}
              />
            </Field>

            <Field id="request-zipcode" label="ZIP code" error={errors.zipcode}>
              <input
                id="request-zipcode"
                name="zipcode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                placeholder="21108"
                value={values.zipcode}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.zipcode)}
                className={`${INPUT_BASE} ${errors.zipcode ? INPUT_BAD : INPUT_OK}`}
              />
            </Field>

            <div className="sm:col-span-2">
              <Field id="request-service" label="Service" error={errors.service}>
                <div className="relative">
                  <select
                    id="request-service"
                    name="service"
                    value={values.service}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.service)}
                    className={`${INPUT_BASE} appearance-none pr-10 ${errors.service ? INPUT_BAD : INPUT_OK}`}
                  >
                    <option value="">Select a service</option>
                    {SERVICE_GROUPS.map((group) => (
                      <optgroup key={group.label} label={group.label}>
                        {group.options.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                    <option value="other">Something else / Not sure</option>
                  </select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-navy/40" aria-hidden="true">
                    ▾
                  </span>
                </div>
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field id="request-message" label="Message" optional>
                <textarea
                  id="request-message"
                  name="message"
                  rows={3}
                  placeholder="Tell us about your system, the issue, preferred timing, or anything else that helps us prepare."
                  value={values.message}
                  onChange={handleChange}
                  className={`${INPUT_BASE} resize-y leading-relaxed ${INPUT_OK}`}
                />
              </Field>
            </div>

            <div className="flex flex-col gap-4 border-t border-navy/10 pt-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">              <button
                type="submit"
                className="btn-primary inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[0.78rem]"
              >
                <span>Send request</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>

              {status === 'submitted' ? (
                <p className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-iso-blue">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Request captured in your browser. Connect a backend to deliver it.</span>
                </p>
              ) : (
                <p className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-navy/45">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>We’ll review your details and follow up with next steps.</span>
                </p>
              )}
            </div>
          </form>

          <div className="-mx-5 -mb-5 mt-5 flex items-start gap-3 border-t border-navy/10 bg-iso-ice/70 px-5 py-3 sm:-mx-6 sm:-mb-6 sm:px-6 lg:-mx-7 lg:-mb-7 lg:px-7">
            <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-iso-orange/10">
              <Wrench className="h-3.5 w-3.5 text-iso-orange" aria-hidden="true" />
            </span>
            <p className="text-[0.82rem] leading-relaxed text-iso-charcoal/70">
              Not sure which service fits? Pick the closest option or choose{' '}
              <span className="font-semibold text-navy">“Something else / Not sure”</span> and
              describe the issue in your message.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
