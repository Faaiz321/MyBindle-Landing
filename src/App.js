import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import ClickFeaturesSection from './components/ClickFeaturesSection';
import HowToInstallSection from './components/HowToInstallSection';
import CtaDonateSection from './components/CtaDonateSection';
import TestimonialsSection from './components/TestimonialsSection';
import FinalCtaSection from './components/FinalCtaSection';

export default function MyBindleLanding() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <ClickFeaturesSection />
      <HowToInstallSection />
      <CtaDonateSection />
      <TestimonialsSection />
      <FinalCtaSection />
    </div>
  );
}