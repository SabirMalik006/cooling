import HeroSection from '../components/sections/HeroSection';
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection';
import ServicesWheelSection from '../components/sections/ServicesWheelSection';
import ServiceAreasSection from '../components/sections/ServiceAreasSection';
import { TestimonialsSection } from '../components/ui/testimonials-6';
import PartnerLogoMarquee from '../components/sections/PartnerLogoMarquee';
import FaqSection from '../components/sections/FaqSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhyChooseUsSection />
      <ServicesWheelSection />
      <ServiceAreasSection />
      <TestimonialsSection />
      <PartnerLogoMarquee />
      <FaqSection />
    </>
  );
}
