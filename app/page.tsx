import HeroSection from '@/components/home/HeroSection';
import HowItWorks from '@/components/home/HowItWorks';
import FeaturedEvents from '@/components/home/FeaturedEvents';
import Categories from '@/components/home/Categories';
import Testimonials from '@/components/home/Testimonials';
import CTASection from '@/components/home/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <HowItWorks />
      <FeaturedEvents />
      <Categories />
      <Testimonials />
      <CTASection />
    </>
  );
}
