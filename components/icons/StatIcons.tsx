import React from 'react';

const iconProps = {
  style: { width: '100%', height: '100%' },
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const SuccessfulProjectsIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M3 13l4 4L19 7" />
        <path d="M14 20H4a2 2 0 01-2-2V6a2 2 0 012-2h10" />
        <path d="M20 10V4h-6" />
        <path d="M20 4l-7 7" />
    </svg>
);

export const SuccessRateIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path d="M12 7v5l3 3" />
    </svg>
);

export const ExpertEngineersIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
);

export const ExperienceIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M12 15h.01" />
        <path d="M16 15h.01" />
        <path d="M8 15h.01" />
    </svg>
);

export const MicrosoftPartnerLogo: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} viewBox="0 0 106 23" fill="currentColor">
      <path d="M0 0h10.9v10.9H0z" fill="#f25022"/>
      <path d="M11.9 0h10.9v10.9H11.9z" fill="#7fba00"/>
      <path d="M0 11.9h10.9v10.9H0z" fill="#00a4ef"/>
      <path d="M11.9 11.9h10.9v10.9H11.9z" fill="#ffb900"/>
      <text x="28" y="16" fontFamily="Segoe UI, Arial, sans-serif" fontSize="16" fill="#5e5e5e">Microsoft</text>
    </svg>
);

export const LcciLogo: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <path d="M12 2v20M2 12h20" />
    </svg>
);

export const AwardLogo: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
);