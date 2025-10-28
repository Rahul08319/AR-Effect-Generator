
import React from 'react';

export const MagicWandIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 4V2" />
    <path d="M15 10V8" />
    <path d="M12.5 6.5L14 5" />
    <path d="M6 22l6-6" />
    <path d="M22 6l-6 6" />
    <path d="M19 3l-1.5 1.5" />
    <path d="M15 22l-1.5-1.5" />
    <path d="M9.5 14.5L11 13" />
    <path d="M3 19l1.5-1.5" />
    <path d="M5 11l-1.5-1.5" />
    <path d="M21 15l-1.5-1.5" />
  </svg>
);
