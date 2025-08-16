import React from 'react';

export const GavelIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6"
    {...props}
  >
    <path d="M1 21h12v2H1zM18.82.35L11.3 7.87c-1.35 1.35-1.35 3.54 0 4.89l.35.35L1.5 23.23l1.27 1.27L22.9 4.35l.35.35c1.35 1.35 3.54 1.35 4.89 0l-7.52-7.52c-1.35-1.35-3.54-1.35-4.89 0l-.36-.35c-1.35-1.35-3.54-1.35-4.89 0L18.82.35zM12 8.58l-2.06-2.06 6.09-6.09 2.06 2.06-6.09 6.09z" />
  </svg>
);