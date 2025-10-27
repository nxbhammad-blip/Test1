import React from 'react';

const iconProps = {
  style: { width: '100%', height: '100%' },
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const ExpertiseIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
        <path d="M9 12l2 2 4-4" />
    </svg>
);

export const BusinessGrowthIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M17 7h4v4" />
    </svg>
);

export const PartnershipIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M9 11l-4 4l-1.5-1.5" />
        <path d="M14 4l2.5 2.5" />
        <path d="M22 12l-6 6l-3.5-3.5" />
        <path d="M3 21.5L8 16" />
        <path d="M16 8L8.5 15.5" />
    </svg>
);

export const ProcessIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M3 6h18M3 12h18M3 18h18" />
        <circle cx="6" cy="6" r="2" stroke="none" className="text-orange-200 fill-current"/>
        <circle cx="12" cy="12" r="2" stroke="none" className="text-orange-400 fill-current"/>
        <circle cx="18" cy="18" r="2" stroke="none" className="text-orange-600 fill-current"/>
    </svg>
);
