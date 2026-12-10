import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Send, Clock, Wrench, MapPin, Phone, AlertCircle, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { coverageRegions } from '../../data/serviceAreas';
import { flatServices, serviceCategories } from '../../data/services';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_RE = /^[A-Za-z][A-Za-z .'-]*$/;
const PHONE_RE = /^(?:\+1[\s.-]*)?(?:\(\d{3}\)|\d{3})[\s.-]*\d{3}[\s.-]*\d{4}$/;
const SERVICE_AREA_CODES = new Set([
  '202', '227', '240', '276', '301', '410', '434', '443', '540', '571',
  '667', '686', '703', '757', '771', '804', '826', '948',
]);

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
  const [values, setValues] = useState(() => {
    const requestedService = new URLSearchParams(window.location.search).get('service');
    const requestedCategory = serviceCategories.find((category) => category.id === requestedService);
    const requestedSubService = flatServices.find((service) => service.href === requestedService);
    const requestedLeafService = requestedCategory?.leaf
      ? flatServices.find((service) => service.categoryId === requestedCategory.id)
      : undefined;

    return {
      name: '',
      email: '',
      phone: '',
      zipcode: '',
      'service-category': requestedCategory?.id || requestedSubService?.categoryId || '',
      service: requestedSubService?.href || requestedLeafService?.href || '',
      'service-action': '',
      message: '',
    };
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const confirmationRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const selectedCategory = serviceCategories.find(
    (category) => category.id === values['service-category'],
  );
  const availableServices = selectedCategory
    ? flatServices.filter((service) => service.categoryId === selectedCategory.id)
    : [];
  const selectedService = availableServices.find((service) => service.href === values.service);
  const availableActions = selectedService?.actions || [];

  useEffect(() => {
    const dialog = confirmationRef.current;
    if (!dialog) return;

    if (status === 'submitted' && !dialog.open) dialog.showModal();
    else if (status !== 'submitted' && dialog.open) dialog.close();
  }, [status]);

  const validate = (field, value) => {
    switch (field) {
      case 'name': {
        if (!value.trim()) return 'Please enter your name.';
        if (!NAME_RE.test(value.trim())) return 'Letters only, no numbers or symbols.';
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
        const phone = value.trim();
        if (!PHONE_RE.test(phone)) {
          return 'Enter 10 digits, or use +1 followed by 10 digits.';
        }
        const digits = phone.replace(/\D/g, '');
        const nationalNumber = digits.length === 11 ? digits.slice(1) : digits;
        if (!SERVICE_AREA_CODES.has(nationalNumber.slice(0, 3))) {
          return 'Use a Maryland, Washington, DC, or Virginia area code.';
        }
        return '';
      }
      case 'zipcode': {
        if (!value.trim()) return 'Please enter your ZIP code.';
        if (!/^\d{5}$/.test(value.trim())) return 'ZIP code must be exactly 5 digits.';
        return '';
      }
      case 'service-category': {
        if (!value) return 'Please select a service type.';
        return '';
      }
      case 'service': {
        if (!value && values['service-category'] !== 'other') return 'Please select a service.';
        return '';
      }
      case 'service-action': {
        if (availableActions.length > 0 && !value) return 'Please select a type of work.';
        return '';
      }
      default:
        return '';
    }
  };

  const sanitize = (field, raw) => {
    if (field === 'name') return raw.replace(/[^A-Za-z .'-]/g, '');
    if (field === 'phone') {
      const allowed = raw.replace(/[^\d()+\-. ]/g, '');
      let digitCount = 0;
      let capped = '';
      for (const character of allowed) {
        if (/\d/.test(character)) {
          if (digitCount === 11) break;
          digitCount += 1;
        }
        capped += character;
      }
      return capped.slice(0, 20);
    }
    if (field === 'zipcode') return raw.replace(/\D/g, '').slice(0, 5);
    if (field === 'email') return raw.replace(/\s/g, '');
    return raw;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    const clean = sanitize(name, value);
    const updates = { [name]: clean };
    if (name === 'service-category') {
      const category = serviceCategories.find((item) => item.id === clean);
      const leafService = category?.leaf
        ? flatServices.find((service) => service.categoryId === category.id)
        : undefined;
      updates.service = leafService?.href || '';
      updates['service-action'] = '';
    } else if (name === 'service') {
      updates['service-action'] = '';
    }
    setValues((prev) => ({ ...prev, ...updates }));
    setErrors((prev) => {
      const next = { ...prev };
      Object.keys(updates).forEach((field) => {
        if (field !== name) delete next[field];
      });
      if (!prev[name]) return next;
      const nextErrors = { ...next, [name]: validate(name, clean) };
      if (!nextErrors[name]) delete nextErrors[name];
      return nextErrors;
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
      const firstInvalidField = Object.keys(nextErrors)[0];
      const fieldId =
        firstInvalidField === 'service'
          ? 'request-specific-service'
          : `request-${firstInvalidField}`;
      const first = document.getElementById(fieldId);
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
                Share a few details and we’ll follow up with clear next steps, no autoresponders,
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
              Prefer to talk? Call us directly, we&apos;ll answer, confirm your ZIP, and lock in a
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
              <Field
                id="request-service-category"
                label="Service type"
                error={errors['service-category']}
              >
                <div className="relative">
                  <select
                    id="request-service-category"
                    name="service-category"
                    value={values['service-category']}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors['service-category'])}
                    className={`${INPUT_BASE} appearance-none pr-10 ${errors['service-category'] ? INPUT_BAD : INPUT_OK}`}
                  >
                    <option value="" hidden aria-hidden="true">
                      Select a service type
                    </option>
                    {serviceCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.label}
                      </option>
                    ))}
                    <option value="other">Something else / Not sure</option>
                  </select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-navy/40" aria-hidden="true">
                    ▾
                  </span>
                </div>
              </Field>
            </div>

            {selectedCategory && !selectedCategory.leaf ? (
              <div className="sm:col-span-2">
                <Field
                  id="request-specific-service"
                  label="Specific service"
                  error={errors.service}
                >
                  <div className="relative">
                    <select
                      id="request-specific-service"
                      name="service"
                      value={values.service}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.service)}
                      className={`${INPUT_BASE} appearance-none pr-10 ${errors.service ? INPUT_BAD : INPUT_OK}`}
                    >
                      <option value="">Select a specific service</option>
                      {availableServices.map((service) => (
                        <option key={service.href} value={service.href}>
                          {service.label}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-navy/40" aria-hidden="true">
                      ▾
                    </span>
                  </div>
                </Field>
              </div>
            ) : null}

            {selectedService && availableActions.length > 0 ? (
              <div className="sm:col-span-2">
                <Field
                  id="request-service-action"
                  label="Type of work"
                  error={errors['service-action']}
                >
                  <div className="relative">
                    <select
                      id="request-service-action"
                      name="service-action"
                      value={values['service-action']}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors['service-action'])}
                      className={`${INPUT_BASE} appearance-none pr-10 ${errors['service-action'] ? INPUT_BAD : INPUT_OK}`}
                    >
                      <option value="">Select a type of work</option>
                      {availableActions.map((action) => (
                        <option key={action.id} value={action.id}>
                          {action.label}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-navy/40" aria-hidden="true">
                      ▾
                    </span>
                  </div>
                </Field>
              </div>
            ) : null}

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

              <p className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-navy/45">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Need help? Call us directly about your service request.</span>
              </p>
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

      <dialog
        ref={confirmationRef}
        aria-labelledby="request-confirmation-title"
        aria-describedby="request-confirmation-description"
        className="service-confirmation-dialog m-auto w-[calc(100%-2rem)] max-w-lg border-0 bg-transparent p-0 text-navy"
        onClose={() => setStatus('idle')}
        onCancel={(event) => {
          event.preventDefault();
          confirmationRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            confirmationRef.current?.close();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {status === 'submitted' ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: 'easeOut' }}
            className="relative overflow-hidden border border-white/70 bg-gradient-to-br from-white via-white to-iso-pale-orange p-6 shadow-[0_35px_90px_-35px_rgba(5,18,42,0.65)] sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-iso-blue/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-iso-orange/15 blur-3xl"
            />
            <button
              type="button"
              onClick={() => confirmationRef.current?.close()}
              aria-label="Close confirmation"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-navy/10 bg-white/80 text-navy/55 transition hover:bg-white hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iso-orange"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative flex flex-col items-center text-center">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-iso-blue/15 to-iso-orange/15 text-iso-blue ring-1 ring-white/80 shadow-[0_16px_34px_-18px_rgba(7,133,214,0.65)]">
                <motion.svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-9 w-9"
                  initial={prefersReducedMotion ? false : { scale: 0.7, rotate: -10, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.08,
                    duration: prefersReducedMotion ? 0 : 0.32,
                    ease: 'backOut',
                  }}
                >
                  <motion.circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.38, ease: 'easeOut' }}
                  />
                  <motion.path
                    d="m8 12 2.5 2.5 5.5-5.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      delay: prefersReducedMotion ? 0 : 0.24,
                      duration: prefersReducedMotion ? 0 : 0.3,
                      ease: 'easeOut',
                    }}
                  />
                </motion.svg>
              </div>

              <p className="mt-6 font-display text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-iso-orange">
                Service details complete
              </p>
              <h2
                id="request-confirmation-title"
                className="mx-auto mt-2 max-w-sm text-[1.8rem] font-bold leading-tight text-navy sm:text-[2rem]"
              >
                Thanks for filling out the form!
              </h2>
              <p
                id="request-confirmation-description"
                className="mx-auto mt-3 max-w-md text-[0.95rem] leading-relaxed text-iso-charcoal/75"
              >
                Your details have reached our team. We will contact you as soon as possible.
              </p>

              <div className="mx-auto mt-7 flex w-full max-w-md flex-col items-center justify-center gap-3 sm:flex-row">
                {siteConfig.phone ? (
                  <a
                    href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}
                    className="inline-flex min-h-12 w-full flex-1 items-center justify-center gap-2.5 bg-iso-orange px-5 py-3 font-display text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white shadow-[0_14px_30px_-14px_rgba(244,90,10,0.9)] transition hover:-translate-y-0.5 hover:bg-iso-orange/90"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call {siteConfig.phone}
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => confirmationRef.current?.close()}
                  className="inline-flex min-h-12 w-full flex-1 items-center justify-center border border-navy/15 bg-white/80 px-5 py-3 font-display text-[0.7rem] font-bold uppercase tracking-[0.14em] text-navy transition hover:bg-white"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </dialog>
    </div>
  );
}
