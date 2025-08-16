import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="text-center my-12">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-brand-primary"></div>
      <p className="mt-4 text-lg text-text-secondary font-serif">
        Analyzing legal texts, sacred scriptures, psychological profiles & cosmic patterns...
      </p>
    </div>
  );
};