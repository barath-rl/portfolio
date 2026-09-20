import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { SkillsConstellation } from '../components/SkillsConstellation';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="relative py-24 sm:py-32 px-6 sm:px-8 max-w-6xl mx-auto">
      <SectionHeading
        number="04"
        title="TECHNICAL ARCHITECTURE"
        subtitle="Connected graph of core technologies, specialized LLM frameworks, and database persistence layers."
      />

      <SkillsConstellation />
    </section>
  );
};
