import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { Terminal } from '../components/Terminal';

export const TerminalSection: React.FC = () => {
  return (
    <section id="terminal" className="relative py-20 sm:py-28 px-6 sm:px-8 max-w-6xl mx-auto">
      <SectionHeading
        number="05"
        title="SYSTEM TERMINAL"
        subtitle="Real-time CLI interface reflecting runtime parameters, model architectures, and engineer metadata."
      />

      <Terminal />
    </section>
  );
};
