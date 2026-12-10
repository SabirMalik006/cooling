import { Avatar, AvatarFallback, AvatarImage } from './avatar';
import { InfiniteSlider } from './InfiniteSlider';
import { cn } from '../../lib/utils';
import { useEffect, useRef, useState } from 'react';

export const testimonials = [
  {
    quote: 'Our heat stopped on a cold morning. The technician explained the repair clearly and got everything running again.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=128&h=128&q=80',
    name: 'Morgan Ellis',
    role: 'Sample homeowner',
    company: 'Annapolis',
  },
  {
    quote: 'Scheduling was simple, and the crew took care to keep the work area clean while replacing our air conditioner.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&h=128&q=80',
    name: 'Jordan Reed',
    role: 'Sample homeowner',
    company: 'Baltimore',
  },
  {
    quote: 'They walked us through our heat pump options without pressure and answered every question before starting.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&h=128&q=80',
    name: 'Avery Bennett',
    role: 'Sample homeowner',
    company: 'Frederick',
  },
  {
    quote: 'The team found the airflow issue quickly and explained what to expect from the repair. The house is comfortable again.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=128&h=128&q=80',
    name: 'Casey Brooks',
    role: 'Sample homeowner',
    company: 'Salisbury',
  },
  {
    quote: 'Our maintenance visit was on time and thorough. We got straightforward advice about keeping the system running well.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=128&h=128&q=80',
    name: 'Taylor Morgan',
    role: 'Sample homeowner',
    company: 'Rockville',
  },
  {
    quote: 'The new thermostat is easy to use, and the installer made sure every zone was set up the way we needed.',
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=128&h=128&q=80',
    name: 'Riley Carter',
    role: 'Sample homeowner',
    company: 'Severna Park',
  },
  {
    quote: 'We had questions about our boiler, and the technician took time to explain the options in plain language.',
    image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=128&h=128&q=80',
    name: 'Jamie Parker',
    role: 'Sample homeowner',
    company: 'Odenton',
  },
  {
    quote: 'The crew was respectful of our home and kept us updated from arrival through the final system check.',
    image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=128&h=128&q=80',
    name: 'Drew Collins',
    role: 'Sample homeowner',
    company: 'Crofton',
  },
  {
    quote: 'We noticed the difference in airflow right away. The visit was organized, and the next steps were easy to understand.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=128&h=128&q=80',
    name: 'Alex Bennett',
    role: 'Sample homeowner',
    company: 'Arnold',
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export function TestimonialsSection() {
  const mobileTrackRef = useRef(null);
  const resumeTimerRef = useRef(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);

  useEffect(() => {
    const track = mobileTrackRef.current;
    if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let paused = false;
    const interval = window.setInterval(() => {
      if (paused) return;
      setActiveMobileIndex((current) => {
        const next = (current + 1) % testimonials.length;
        scrollMobileTestimonial(track, next);
        return next;
      });
    }, 4200);

    const pause = () => {
      paused = true;
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = window.setTimeout(() => {
        paused = false;
      }, 6500);
    };

    track.addEventListener('pointerdown', pause);
    track.addEventListener('wheel', pause, { passive: true });

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(resumeTimerRef.current);
      track.removeEventListener('pointerdown', pause);
      track.removeEventListener('wheel', pause);
    };
  }, []);

  useEffect(() => {
    const track = mobileTrackRef.current;
    if (!track) return undefined;

    const updateActiveIndex = () => {
      const cards = [...track.querySelectorAll('[data-mobile-testimonial]')];
      if (!cards.length) return;
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - trackCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });
      setActiveMobileIndex(closestIndex);
    };

    track.addEventListener('scroll', updateActiveIndex, { passive: true });
    return () => track.removeEventListener('scroll', updateActiveIndex);
  }, []);

  const moveMobileTrack = (nextIndex) => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const safeIndex = (nextIndex + testimonials.length) % testimonials.length;
    scrollMobileTestimonial(track, safeIndex);
    setActiveMobileIndex(safeIndex);
  };

  return (
    <section id="reviews" className="relative bg-background py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mx-auto flex max-w-md flex-col items-center justify-center gap-4 text-center">
          <div className="rounded-lg border border-border bg-card px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Testimonials
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            What homeowners say
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Fictional sample testimonials for layout preview. Replace these with customer-approved reviews.
          </p>
        </div>

        <div
          ref={mobileTrackRef}
          className="testimonials-mobile-track no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-5 md:hidden"
          role="region"
          aria-label="Homeowner testimonials, swipe to view more"
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialsCard
              key={`mobile-${testimonial.name}`}
              testimonial={testimonial}
              data-mobile-testimonial
              data-mobile-index={index}
              className="testimonial-mobile-card w-[min(84vw,360px)] max-w-none shrink-0 snap-center"
            />
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between md:hidden" aria-label="Testimonial controls">
          <button
            type="button"
            className="testimonial-control"
            onClick={() => moveMobileTrack(activeMobileIndex - 1)}
            aria-label="Previous testimonial"
          >
            <span aria-hidden="true">&larr;</span>
          </button>
          <div className="flex items-center gap-1.5" aria-label="Choose testimonial">
            {testimonials.map((testimonial, index) => (
              <button
                key={`dot-${testimonial.name}`}
                type="button"
                className={cn('testimonial-dot', activeMobileIndex === index && 'testimonial-dot--active')}
                onClick={() => moveMobileTrack(index)}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={activeMobileIndex === index ? 'true' : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            className="testimonial-control"
            onClick={() => moveMobileTrack(activeMobileIndex + 1)}
            aria-label="Next testimonial"
          >
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>

        <div
          className="testimonials-slider-grid mt-10 hidden grid-cols-2 gap-5 md:grid lg:grid-cols-3 lg:gap-6"
          style={{ WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)', maskImage: 'linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)' }}
        >
          <InfiniteSlider direction="vertical" speed={30} speedOnHover={15}>
            {firstColumn.map((testimonial) => (
              <TestimonialsCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </InfiniteSlider>
          <InfiniteSlider className="hidden md:block" direction="vertical" speed={50} speedOnHover={25}>
            {secondColumn.map((testimonial) => (
              <TestimonialsCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </InfiniteSlider>
          <InfiniteSlider className="hidden lg:block" direction="vertical" speed={35} speedOnHover={17}>
            {thirdColumn.map((testimonial) => (
              <TestimonialsCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </InfiniteSlider>
        </div>
      </div>
    </section>
  );
}

function scrollMobileTestimonial(track, index) {
  const card = track.querySelectorAll('[data-mobile-testimonial]')[index];
  if (!card) return;

  const trackRect = track.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const left =
    track.scrollLeft +
    cardRect.left -
    trackRect.left -
    (track.clientWidth - cardRect.width) / 2;

  track.scrollTo({ left, behavior: 'smooth' });
}

function TestimonialsCard({ testimonial, className, ...props }) {
  const { quote, image, name, role, company } = testimonial;

  return (
    <figure
      className={cn(
        'w-full max-w-xs rounded-3xl border border-border bg-card p-6 text-card-foreground shadow-lg shadow-foreground/10 sm:p-7 dark:bg-card/20',
        className,
      )}
      {...props}
    >
      <blockquote className="text-[0.94rem] leading-relaxed">{quote}</blockquote>
      <figcaption className="mt-5 flex min-w-0 items-center gap-3">
        <Avatar className="h-9 w-9 rounded-full">
          <AvatarImage alt={`${name}'s profile picture`} src={image} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col">
          <cite className="truncate font-medium not-italic leading-5 tracking-tight">{name}</cite>
          <span className="truncate text-sm leading-5 tracking-tight text-muted-foreground">
            {role}{company && ` · ${company}`}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}

export default TestimonialsSection;
