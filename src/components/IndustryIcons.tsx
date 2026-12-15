interface IndustryIconProps {
  sectorId: string;
}

export function IndustrySectorIcon({ sectorId }: IndustryIconProps) {
  const common = {
    viewBox: '0 0 28 28',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'industry-icon-svg h-5 w-5',
    'aria-hidden': true,
  };

  switch (sectorId) {
    case 'oil-gas':
      return (
        <svg {...common}>
          <path d="M9 24 L13 4 H15 L19 24" className="industry-icon-draw" strokeDasharray="60" />
          <line x1="7" y1="24" x2="21" y2="24" />
          <line x1="10.5" y1="16" x2="17.5" y2="16" />
          <line x1="11.5" y1="10" x2="16.5" y2="10" />
          <path d="M10.5 16 L17.5 10 M17.5 16 L10.5 10" />
        </svg>
      );

    case 'refineries':
      return (
        <svg {...common}>
          <rect x="7" y="5" width="7" height="19" rx="3" className="industry-icon-draw" strokeDasharray="60" />
          <line x1="7" y1="11" x2="14" y2="11" />
          <line x1="7" y1="17" x2="14" y2="17" />
          <path d="M14 9 H20 V24 M17 15 H22 V24" />
          <line x1="4" y1="24" x2="24" y2="24" />
        </svg>
      );

    case 'petrochemicals':
      return (
        <svg {...common}>
          <path d="M9 4 H19 M11 4 V10 L6 21 C5.5 22.5 6.5 24 8 24 H20 C21.5 24 22.5 22.5 22 21 L17 10 V4" className="industry-icon-draw" strokeDasharray="72" />
          <line x1="8" y1="17" x2="20" y2="17" />
          <circle cx="12" cy="20.5" r="1" />
          <circle cx="16.5" cy="19.5" r="1" />
        </svg>
      );

    case 'fertilisers':
      return (
        <svg {...common}>
          <circle cx="14" cy="13" r="7" className="industry-icon-draw" strokeDasharray="50" />
          <line x1="9" y1="18.5" x2="8" y2="24" />
          <line x1="19" y1="18.5" x2="20" y2="24" />
          <line x1="14" y1="20" x2="14" y2="24" />
          <line x1="5" y1="24" x2="23" y2="24" />
          <path d="M11 13 H17" />
        </svg>
      );

    case 'power':
      return (
        <svg {...common}>
          <circle cx="14" cy="14" r="8.5" className="industry-icon-draw" strokeDasharray="60" />
          <circle cx="14" cy="14" r="2.2" />
          <path d="M14 5.5 V11.5 M21.4 18.2 L16 15.1 M6.6 18.2 L12 15.1" />
          <line x1="7" y1="24.5" x2="21" y2="24.5" />
        </svg>
      );

    case 'steel':
      return (
        <svg {...common}>
          <path d="M6 24 L8.5 9 H15.5 L18 24 Z" className="industry-icon-draw" strokeDasharray="64" />
          <path d="M15.5 11 H21 V24" />
          <path d="M9 9 C9 6.5 11 5 12 4 C13 5 15 6.5 15 9" />
          <line x1="4" y1="24" x2="24" y2="24" />
        </svg>
      );

    case 'manufacturing':
      return (
        <svg {...common}>
          <path d="M4 24 V12 L10 15 V12 L16 15 V12 L24 15 V24 Z" className="industry-icon-draw" strokeDasharray="75" />
          <rect x="8" y="18.5" width="3" height="2.5" />
          <rect x="14" y="18.5" width="3" height="2.5" />
          <line x1="19.5" y1="13" x2="19.5" y2="6" />
          <line x1="22.5" y1="14" x2="22.5" y2="6" />
        </svg>
      );

    case 'infrastructure':
      return (
        <svg {...common}>
          <path d="M4 20 H24 M6 20 L10 9 H18 L22 20" className="industry-icon-draw" strokeDasharray="64" />
          <line x1="10" y1="9" x2="10" y2="24" />
          <line x1="18" y1="9" x2="18" y2="24" />
          <path d="M10 15 L18 9 M10 9 L18 15" />
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <polygon points="14,4 23,9 5,9" className="industry-icon-draw" strokeDasharray="55" />
          <line x1="7.5" y1="9" x2="7.5" y2="21" />
          <line x1="12" y1="9" x2="12" y2="21" />
          <line x1="16" y1="9" x2="16" y2="21" />
          <line x1="20.5" y1="9" x2="20.5" y2="21" />
          <line x1="4.5" y1="21" x2="23.5" y2="21" />
          <line x1="4" y1="24" x2="24" y2="24" />
        </svg>
      );
  }
}
