import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ExperienceTimeline } from '../components/ExperienceTimeline';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 sm:py-32 px-6 sm:px-8 max-w-6xl mx-auto">
      <SectionHeading
        number="03"
        title="PROFESSIONAL EXPERIENCE"
        subtitle="Chronological track record of production engineering contributions and intelligent workflow deployments."
      />

      <ExperienceTimeline />
    </section>
  );
};
