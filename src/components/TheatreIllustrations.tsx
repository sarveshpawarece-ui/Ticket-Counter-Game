import React from 'react';
import type { AvatarVariant, CustomerStatus } from '../types/game';

export const TheatreMarqueeHero: React.FC = () => (
  <svg
    viewBox="0 0 360 190"
    className="hero-theatre-svg"
    role="img"
    aria-label="Cartoon Theatre Ticket Counter Illustration"
  >
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3b0764" />
        <stop offset="100%" stopColor="#581c87" />
      </linearGradient>
      <linearGradient id="boothGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fef3c7" />
        <stop offset="100%" stopColor="#fde68a" />
      </linearGradient>
      <linearGradient id="signGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#f59e0b" />
        <stop offset="50%" stopColor="#facc15" />
        <stop offset="100%" stopColor="#fb923c" />
      </linearGradient>
    </defs>

    {/* Night sky backdrop */}
    <rect x="8" y="8" width="344" height="174" rx="22" fill="url(#skyGrad)" stroke="#facc15" strokeWidth="3" />

    {/* Twinkling stars */}
    <circle cx="42" cy="36" r="2.5" fill="#fde047" className="twinkle-1" />
    <circle cx="315" cy="32" r="3" fill="#fde047" className="twinkle-2" />
    <circle cx="285" cy="54" r="2" fill="#fef08a" className="twinkle-1" />
    <circle cx="72" cy="58" r="2" fill="#fef08a" className="twinkle-2" />

    {/* Red/Violet theatre curtains */}
    <path d="M18 18 Q55 65 28 174 L18 174 Z" fill="#9333ea" opacity="0.85" />
    <path d="M342 18 Q305 65 332 174 L342 174 Z" fill="#9333ea" opacity="0.85" />

    {/* Marquee roof */}
    <rect x="78" y="22" width="204" height="36" rx="10" fill="#7c3aed" stroke="#facc15" strokeWidth="3" />
    <rect x="86" y="29" width="188" height="22" rx="6" fill="url(#signGrad)" />
    <text
      x="180"
      y="44"
      textAnchor="middle"
      fill="#3b0764"
      fontSize="12.5"
      fontWeight="800"
      fontFamily="Fredoka, sans-serif"
      letterSpacing="1.5"
    >
      GRAND DSA THEATRE
    </text>

    {/* Marquee bulbs */}
    {[90, 112, 134, 156, 178, 200, 222, 244, 266].map((bx, i) => (
      <circle
        key={bx}
        cx={bx}
        cy="22"
        r="3"
        fill={i % 2 === 0 ? '#fef08a' : '#fb923c'}
        className={i % 2 === 0 ? 'bulb-even' : 'bulb-odd'}
      />
    ))}

    {/* Ticket Booth Body */}
    <rect x="108" y="60" width="144" height="114" rx="10" fill="url(#boothGrad)" stroke="#4c1d95" strokeWidth="3" />
    {/* Booth Window */}
    <rect x="124" y="72" width="112" height="58" rx="10" fill="#2e1065" stroke="#f59e0b" strokeWidth="3" />

    {/* Ticket Seller inside window */}
    <circle cx="180" cy="96" r="14" fill="#fed7aa" stroke="#4c1d95" strokeWidth="2.5" />
    <path d="M166 91 Q180 76 194 91" fill="#4c1d95" />
    {/* Cap */}
    <rect x="167" y="78" width="26" height="8" rx="4" fill="#f59e0b" stroke="#4c1d95" strokeWidth="2" />
    <circle cx="175" cy="96" r="2" fill="#1e1b4b" />
    <circle cx="185" cy="96" r="2" fill="#1e1b4b" />
    <path d="M175 102 Q180 106 185 102" fill="none" stroke="#1e1b4b" strokeWidth="2" strokeLinecap="round" />
    {/* Bowtie */}
    <path d="M164 128 Q180 112 196 128 Z" fill="#7c3aed" stroke="#4c1d95" strokeWidth="2" />
    <polygon points="174,116 186,122 186,110" fill="#facc15" />
    <polygon points="186,116 174,122 174,110" fill="#facc15" />

    {/* Counter ledge */}
    <rect x="98" y="130" width="164" height="12" rx="6" fill="#fb923c" stroke="#4c1d95" strokeWidth="2.5" />
    {/* Booth lower panel */}
    <rect x="122" y="148" width="116" height="18" rx="5" fill="#7c3aed" />
    <text
      x="180"
      y="160.5"
      textAnchor="middle"
      fill="#fef08a"
      fontSize="10"
      fontWeight="800"
      fontFamily="Fredoka, sans-serif"
      letterSpacing="1.2"
    >
      TICKETS
    </text>

    {/* Floating golden ticket */}
    <g transform="translate(274, 118) rotate(-12)" className="float-ticket">
      <rect x="0" y="0" width="44" height="24" rx="4" fill="#facc15" stroke="#4c1d95" strokeWidth="2.5" />
      <line x1="12" y1="0" x2="12" y2="24" stroke="#4c1d95" strokeWidth="2" strokeDasharray="3 2" />
      <text x="27" y="15" textAnchor="middle" fill="#4c1d95" fontSize="8" fontWeight="800">
        VIP
      </text>
    </g>
  </svg>
);

interface TicketBoothProps {
  ticketIssuing: boolean;
  isAngryMoment: boolean;
}

export const TicketBoothCounter: React.FC<TicketBoothProps> = ({
  ticketIssuing,
  isAngryMoment,
}) => (
  <div className="ticket-booth-wrapper">
    <svg viewBox="0 0 150 185" className="ticket-booth-svg" role="img" aria-label="Ticket Counter">
      {/* Awning */}
      <path d="M10 34 L140 34 L132 14 L18 14 Z" fill="#7c3aed" stroke="#4c1d95" strokeWidth="3" />
      {[20, 44, 68, 92, 116].map((x, idx) => (
        <path
          key={x}
          d={`M${x} 34 L${x + 24} 34 L${x + 24} 42 Q${x + 12} 48 ${x} 42 Z`}
          fill={idx % 2 === 0 ? '#facc15' : '#fb923c'}
          stroke="#4c1d95"
          strokeWidth="2"
        />
      ))}

      {/* Sign */}
      <rect x="26" y="2" width="98" height="18" rx="6" fill="#facc15" stroke="#4c1d95" strokeWidth="2.5" />
      <text
        x="75"
        y="14"
        textAnchor="middle"
        fill="#3b0764"
        fontSize="9.5"
        fontWeight="800"
        fontFamily="Fredoka, sans-serif"
      >
        TICKET COUNTER
      </text>

      {/* Booth Body */}
      <rect x="18" y="42" width="114" height="132" rx="10" fill="#fef3c7" stroke="#4c1d95" strokeWidth="3" />
      <rect x="28" y="52" width="94" height="60" rx="8" fill="#2e1065" stroke="#f59e0b" strokeWidth="2.5" />

      {/* Seller */}
      <circle cx="75" cy="77" r="15" fill="#fed7aa" stroke="#4c1d95" strokeWidth="2.5" />
      <rect x="61" y="57" width="28" height="9" rx="4" fill="#f59e0b" stroke="#4c1d95" strokeWidth="2" />
      <circle cx="69" cy="77" r="2.2" fill="#1e1b4b" />
      <circle cx="81" cy="77" r="2.2" fill="#1e1b4b" />
      {isAngryMoment ? (
        <path d="M69 86 Q75 81 81 86" fill="none" stroke="#1e1b4b" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M69 83 Q75 88 81 83" fill="none" stroke="#1e1b4b" strokeWidth="2" strokeLinecap="round" />
      )}
      <path d="M55 110 Q75 93 95 110 Z" fill="#8b5cf6" stroke="#4c1d95" strokeWidth="2" />

      {/* Counter Ledge */}
      <rect x="10" y="112" width="130" height="12" rx="6" fill="#fb923c" stroke="#4c1d95" strokeWidth="2.5" />

      {/* Base */}
      <rect x="30" y="134" width="90" height="28" rx="6" fill="#7c3aed" />
      <text
        x="75"
        y="151"
        textAnchor="middle"
        fill="#fef08a"
        fontSize="10"
        fontWeight="800"
        fontFamily="Fredoka, sans-serif"
      >
        SELL HERE
      </text>
    </svg>

    {ticketIssuing && (
      <div className="issued-ticket-pop" aria-hidden="true">
        🎟️ +TICKET!
      </div>
    )}
  </div>
);

interface CustomerAvatarProps {
  variant: AvatarVariant;
  color: string;
  anger: number;
  status: CustomerStatus;
}

export const CustomerAvatar: React.FC<CustomerAvatarProps> = ({
  variant,
  color,
  anger,
  status,
}) => {
  const isFurious = anger >= 75 || status === 'leaving_angry';
  const isWorried = anger >= 40 && anger < 75 && status !== 'leaving_happy';
  const isHappy = status === 'leaving_happy';

  return (
    <svg viewBox="0 0 80 88" className="customer-avatar-svg" aria-hidden="true">
      {/* Body / Shirt */}
      <path
        d="M18 84 Q20 56 40 56 Q60 56 62 84 Z"
        fill={color}
        stroke="#3b0764"
        strokeWidth="3"
      />
      {/* Head */}
      <circle cx="40" cy="36" r="20" fill="#fde68a" stroke="#3b0764" strokeWidth="3" />

      {/* Accessory */}
      {variant === 'cap' && (
        <g>
          <path d="M20 28 Q40 12 60 28 Z" fill="#7c3aed" stroke="#3b0764" strokeWidth="2.5" />
          <rect x="38" y="24" width="26" height="5" rx="2.5" fill="#facc15" stroke="#3b0764" strokeWidth="2" />
        </g>
      )}
      {variant === 'beanie' && (
        <g>
          <path d="M21 29 Q40 10 59 29 Z" fill="#ec4899" stroke="#3b0764" strokeWidth="2.5" />
          <circle cx="40" cy="14" r="5" fill="#fef08a" stroke="#3b0764" strokeWidth="2" />
        </g>
      )}
      {variant === 'glasses' && (
        <g>
          <rect x="24" y="30" width="13" height="10" rx="3" fill="none" stroke="#3b0764" strokeWidth="2.5" />
          <rect x="43" y="30" width="13" height="10" rx="3" fill="none" stroke="#3b0764" strokeWidth="2.5" />
          <line x1="37" y1="35" x2="43" y2="35" stroke="#3b0764" strokeWidth="2.5" />
        </g>
      )}
      {variant === 'headphones' && (
        <g>
          <path d="M18 36 Q18 12 40 12 Q62 12 62 36" fill="none" stroke="#38bdf8" strokeWidth="4" />
          <rect x="13" y="29" width="8" height="15" rx="4" fill="#7c3aed" stroke="#3b0764" strokeWidth="2" />
          <rect x="59" y="29" width="8" height="15" rx="4" fill="#7c3aed" stroke="#3b0764" strokeWidth="2" />
        </g>
      )}
      {variant === 'star' && (
        <polygon
          points="40,8 43,15 50,15 44,19 46,26 40,22 34,26 36,19 30,15 37,15"
          fill="#facc15"
          stroke="#3b0764"
          strokeWidth="2"
        />
      )}
      {variant === 'popcorn' && (
        <path d="M24 23 Q40 13 56 23" fill="none" stroke="#fb923c" strokeWidth="5" strokeLinecap="round" />
      )}

      {/* Eyes */}
      <circle cx="32" cy="35" r="2.6" fill="#1e1b4b" />
      <circle cx="48" cy="35" r="2.6" fill="#1e1b4b" />

      {/* Eyebrows when angry */}
      {isFurious && (
        <g>
          <line x1="27" y1="28" x2="36" y2="32" stroke="#dc2626" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="53" y1="28" x2="44" y2="32" stroke="#dc2626" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}

      {/* Mouth */}
      {isHappy ? (
        <path d="M32 43 Q40 52 48 43" fill="#fff" stroke="#1e1b4b" strokeWidth="2.5" strokeLinecap="round" />
      ) : isFurious ? (
        <path d="M33 48 Q40 41 47 48" fill="none" stroke="#dc2626" strokeWidth="2.8" strokeLinecap="round" />
      ) : isWorried ? (
        <line x1="34" y1="45" x2="46" y2="45" stroke="#1e1b4b" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <path d="M34 43 Q40 48 46 43" fill="none" stroke="#1e1b4b" strokeWidth="2.5" strokeLinecap="round" />
      )}
    </svg>
  );
};
