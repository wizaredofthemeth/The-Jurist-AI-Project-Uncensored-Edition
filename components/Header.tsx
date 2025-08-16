import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-brand-primary shadow-lg">
      <div className="container mx-auto px-4 md:px-8 py-4 text-center">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-wider">
          The Jurist AI Project: Uncensored Edition
        </h1>
        <p className="text-sm md:text-base text-red-200 mt-1">
          Unfiltered Synthesis of Law, Theology, Psychology & Esoteric Patterns
        </p>
      </div>
    </header>
  );
};