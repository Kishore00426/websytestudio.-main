import React from 'react';
import Hero from '../components/Hero';
import StrugglesSection from '../components/StrugglesSection';
import SolutionSection from '../components/SolutionSection';
import ComparisonSection from '../components/ComparisonSection';
import HowItWorks from '../components/HowItWorks';
import ArchitectsSection from '../components/ArchitectsSection';
import PricingCarousel from '../components/PricingCarousel';
import CTASection from '../components/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <StrugglesSection />
      <SolutionSection />
      <ComparisonSection />
      <HowItWorks />
      <ArchitectsSection />
      <PricingCarousel />
      <CTASection />
    </>
  );
}
