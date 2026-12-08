import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import useReveals from '../../animations/useReveals';
import useReducedMotion from '../../hooks/useReducedMotion';

export const faqs = [
  {
    question: 'Do you work with the heating or cooling system I already have?',
    answer:
      'Yes. We service, repair and maintain many existing systems, and equipment brands are confirmed project by project. Tell us the make, model or a photo of the unit when you request service so we can plan accurately.',
  },
  {
    question: 'How quickly can I schedule a service visit?',
    answer:
      'Availability depends on the type of work and current schedule. Send a service request with your ZIP code and preferred timing, and our team will confirm the next available appointment and any useful preparation before the visit.',
  },
  {
    question: 'Do you handle both residential and light commercial work?',
    answer:
      'Yes. ISO Mechanical serves homes and light commercial properties. We can help with repairs, planned maintenance, equipment replacement, indoor air quality, thermostats and ductless systems.',
  },
  {
    question: 'What information should I include with my request?',
    answer:
      'Include the service you need, your address or ZIP code, the equipment involved and a short description of the issue. Photos, system labels and any known error codes can help us review the request before scheduling.',
  },
];

export default function FaqSection() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState(0);

  useReveals(rootRef, { reduced, start: 'top 85%' });

  return (
    <section
      id="faq"
      ref={rootRef}
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(35% 45% at 10% 100%, rgba(7,133,214,0.07), transparent 70%), radial-gradient(32% 40% at 95% 15%, rgba(244,90,10,0.06), transparent 70%)',
        }}
      />

      <div className="shell relative">
        <h2
          id="faq-heading"
          className="mb-7 text-center font-display text-3xl font-extrabold tracking-tight text-navy sm:mb-9 sm:text-4xl"
        >
          Frequently Asked
        </h2>

        <div className="fade-up mx-auto w-full space-y-4">
            {faqs.map((faq, index) => (
              <motion.article
                layout
                transition={{ layout: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } }}
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition-[border-color,background-color,box-shadow,transform] duration-500 ${
                  openIndex === index
                    ? 'border-iso-blue/25 bg-white shadow-[0_18px_50px_-28px_rgba(12,44,86,0.38)]'
                    : 'border-navy/[0.08] bg-iso-soft-white/65 hover:-translate-y-0.5 hover:border-navy/20 hover:bg-white hover:shadow-[0_14px_32px_-24px_rgba(12,44,86,0.35)]'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-trigger-${index + 1}`}
                    aria-controls={`faq-panel-${index + 1}`}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-iso-blue/50 sm:px-7 sm:py-6"
                    aria-expanded={openIndex === index}
                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  >
                    <span className="flex min-w-0 items-baseline gap-4">
                      <span
                        className={`font-display text-[0.65rem] font-bold tracking-[0.16em] transition-colors ${
                          openIndex === index ? 'text-iso-orange' : 'text-navy/35'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-[1.08rem] font-extrabold leading-snug text-navy sm:text-[1.2rem]">
                        {faq.question}
                      </span>
                    </span>
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-out ${
                        openIndex === index
                          ? 'rotate-45 border-iso-orange/30 bg-iso-pale-orange text-iso-orange'
                          : 'border-navy/10 bg-white text-navy/55'
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      id={`faq-panel-${index + 1}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${index + 1}`}
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 pl-[3.25rem] pr-7 sm:px-7 sm:pb-7 sm:pl-[4.25rem] sm:pr-16">
                        <p className="max-w-[58ch] border-l-2 border-iso-blue/25 pl-5 text-[0.94rem] leading-[1.8] text-iso-charcoal/75">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            ))}
          </div>
        </div>
    </section>
  );
}
