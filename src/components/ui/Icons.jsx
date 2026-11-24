import React from 'react';

const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const MenuIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} {...baseProps}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} {...baseProps}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const ArrowForwardIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...baseProps}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowBackIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} {...baseProps}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const WaterIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} {...baseProps}>
    <path d="M3 15c2 0 2.5-1.5 4.5-1.5S10 15 12 15s2.5-1.5 4.5-1.5S19 15 21 15" />
    <path d="M3 19c2 0 2.5-1.5 4.5-1.5S10 19 12 19s2.5-1.5 4.5-1.5S19 19 21 19" />
    <path d="M12 4v6M8.5 7.5L12 4l3.5 3.5" />
  </svg>
);

export const LandscapeIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} {...baseProps}>
    <path d="M3 18l6-9 4 6 3-4 5 7H3z" />
    <circle cx="17.5" cy="6.5" r="2" />
  </svg>
);

export const CityIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} {...baseProps}>
    <path d="M4 20V8l6-3v15M10 20V10l10-3v13M2 20h20" />
    <path d="M7 11h.01M7 14h.01M14 13h.01M17 13h.01M14 16h.01M17 16h.01" />
  </svg>
);

export const MapIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} {...baseProps}>
    <path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z" />
    <path d="M9 3v15M15 6v15" />
  </svg>
);

export const SchoolIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} {...baseProps}>
    <path d="M12 4L2 9l10 5 10-5-10-5z" />
    <path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
    <path d="M22 9v6" />
  </svg>
);

export const KayakIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} {...baseProps}>
    <path d="M3 16c2 0 2.5-1.5 4.5-1.5S10 16 12 16s2.5-1.5 4.5-1.5S19 16 21 16" />
    <path d="M5 13l7-7 7 7" />
    <path d="M12 6v7" />
  </svg>
);

export const PhoneIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} {...baseProps}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const MailIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} {...baseProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);
