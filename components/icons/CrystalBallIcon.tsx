import React from 'react';

export const CrystalBallIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6"
    {...props}
  >
    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm-2.5-6.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
    <path d="M12 4.5c-2.42 0-4.5 1.2-4.5 2.5 0 .61.39 1.25 1.13 1.79.3.21.57.4.87.58V11a2 2 0 104 0V9.37c.3-.18.57-.37.87-.58C16.61 8.25 17 7.61 17 7c0-1.3-2.08-2.5-4.5-2.5zM12 6c1.1 0 2 .45 2 1s-.9 1-2 1-2-.45-2-1 .9-1 2-1z" />
  </svg>
);