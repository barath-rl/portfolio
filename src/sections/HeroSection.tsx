import React from 'react';
import { HeroCinematic } from '../components/HeroCinematic';

export const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16">
      <HeroCinematic />
    </section>
  );
};
