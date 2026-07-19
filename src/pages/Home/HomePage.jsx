import SEO from '../../components/common/SEO';
import HeroSection from './sections/HeroSection';
import FeaturesSection from './sections/FeaturesSection';
import CategoriesSection from './sections/CategoriesSection';
import PopularSection from './sections/PopularSection';
import HowItWorksSection from './sections/HowItWorksSection';
import FaqSection from './sections/FaqSection';
import CtaSection from './sections/CtaSection';

/** Landing page — marketing sections composed from ./sections. */
export default function HomePage() {
  return (
    <>
      <SEO path="/" />
      <HeroSection />
      <FeaturesSection />
      <CategoriesSection />
      <PopularSection />
      <HowItWorksSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
