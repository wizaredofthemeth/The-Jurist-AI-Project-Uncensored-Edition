import React from 'react';
import { DISCLAIMER_TEXT } from '../constants';

export const Disclaimer: React.FC = () => {
  return (
    <div className="mt-8 p-4 bg-brand-primary/20 border-l-4 border-brand-accent text-red-200 rounded-r-lg shadow-sm">
      <p className="text-sm font-medium">
        <strong className="text-red-100">Operational Mandate:</strong> {DISCLAIMER_TEXT}
      </p>
    </div>
  );
};