import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const legalContent = {
  terms: {
    eyebrow: 'Terms & Conditions',
    title: 'Terms of Service',
    intro:
      'These terms describe how this website may be used and how service requests are handled by ISO Mechanical.',
    sections: [
      {
        title: 'Service requests',
        body:
          'Submitting a form or requesting a callback does not guarantee availability or establish a service agreement. Service scope, timing, access requirements and pricing are confirmed by ISO Mechanical before work begins.',
      },
      {
        title: 'Website information',
        body:
          'Content is provided for general information about heating, cooling and indoor comfort services. Service recommendations may vary based on the property, existing equipment, site conditions and applicable codes.',
      },
      {
        title: 'Scheduling and access',
        body:
          'Customers are responsible for providing accurate contact and location details and for making the service area accessible at the confirmed appointment time.',
      },
      {
        title: 'Updates',
        body:
          'These terms may be updated to reflect changes to the website or business practices. The most recent version will be available on this page.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Privacy Policy',
    title: 'Privacy Information',
    intro:
      'This policy explains how information submitted through the ISO Mechanical website may be used.',
    sections: [
      {
        title: 'Information collected',
        body:
          'We may collect contact details, service location, equipment information and a description of the requested work when a customer submits a service request or contacts us.',
      },
      {
        title: 'How information is used',
        body:
          'Submitted information is used to review and respond to requests, schedule services, communicate about appointments and provide relevant customer support.',
      },
      {
        title: 'Information sharing',
        body:
          'Personal information is not sold. Information may be shared only with service providers or as required to operate, schedule or legally administer a customer request.',
      },
      {
        title: 'Your choices',
        body:
          'To ask about information you have submitted or request an update or deletion, contact ISO Mechanical using the details on this website.',
      },
    ],
  },
};

export default function LegalPage({ type }) {
  const content = legalContent[type] || legalContent.terms;

  return (
    <section className="relative overflow-hidden bg-iso-soft-white py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80"
        style={{
          background:
            'radial-gradient(42% 60% at 50% 0%, rgba(7,133,214,0.09), transparent 75%)',
        }}
      />

      <div className="shell relative">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 border-b border-navy/10 pb-8">
            <div className="eyebrow mb-5 text-iso-orange">
              <span className="h-px w-8 bg-iso-orange" />
              <span className="text-navy/70">{content.eyebrow}</span>
            </div>
            <h1 className="max-w-[16ch] text-[clamp(2.2rem,6vw,4.6rem)] font-bold text-navy">
              {content.title}
            </h1>
            <p className="mt-5 max-w-[58ch] text-[1rem] leading-relaxed text-iso-charcoal/70">
              {content.intro}
            </p>
          </div>

          <div className="grid gap-4">
            {content.sections.map((section, index) => (
              <article
                key={section.title}
                className="grid gap-4 rounded-2xl border border-navy/[0.08] bg-white p-6 shadow-[0_18px_55px_-38px_rgba(12,28,58,0.45)] sm:grid-cols-[3.5rem_1fr] sm:p-8"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-iso-pale-orange font-display text-[0.68rem] font-bold text-iso-orange">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h2 className="text-[1.2rem] font-bold text-navy sm:text-[1.35rem]">
                    {section.title}
                  </h2>
                  <p className="mt-3 max-w-[68ch] text-[0.92rem] leading-[1.75] text-iso-charcoal/72">
                    {section.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-navy/10 pt-7 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 text-[0.82rem] text-iso-charcoal/65">
              <ShieldCheck className="h-5 w-5 text-iso-blue" aria-hidden="true" />
              <span>{siteConfig.fullName}</span>
            </div>
            <Link
              to="/contact-us"
              className="font-display text-[0.68rem] font-bold uppercase tracking-[0.16em] text-iso-orange"
            >
              Contact ISO Mechanical
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
