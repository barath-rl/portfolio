import React from 'react';

export const Vignette: React.FC = () => {
  return (
    <div
      className="vignette-layer fixed inset-0 pointer-events-none z-40 cinematic-vignette select-none"
      aria-hidden="true"
    />
  );
};
