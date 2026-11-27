import React from 'react';

interface CarIllustrationProps {
  bodyType: 'sedan' | 'suv' | 'luxury';
  color?: string;
  className?: string;
}

function getBodyPalette(color = '') {
  if (color.includes('أسود')) {
    return { main: '#1E293B', highlight: '#475569', shadow: '#0F172A' };
  }
  if (color.includes('رمادي')) {
    return { main: '#64748B', highlight: '#94A3B8', shadow: '#334155' };
  }
  if (color.includes('فضي') || color.includes('سيلفر')) {
    return { main: '#CBD5E1', highlight: '#F1F5F9', shadow: '#64748B' };
  }
  return { main: '#F8FAFC', highlight: '#FFFFFF', shadow: '#94A3B8' };
}

export const CarIllustration: React.FC<CarIllustrationProps> = ({
  bodyType,
  color = 'أبيض',
  className = 'w-full h-32',
}) => {
  const p = getBodyPalette(color);
  const gradId = `car-grad-${bodyType}-${color.length}`;

  return (
    <svg
      viewBox="0 0 320 140"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.highlight} />
          <stop offset="55%" stopColor={p.main} />
          <stop offset="100%" stopColor={p.shadow} />
        </linearGradient>
        <radialGradient id="floor-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Studio floor shadow */}
      <ellipse cx="160" cy="118" rx="126" ry="12" fill="url(#floor-shadow)" />

      {bodyType === 'suv' ? (
        <g>
          {/* SUV Silhouette */}
          <path
            d="M36 92 C34 78, 40 68, 56 64 L92 60 L124 34 C132 28, 146 26, 178 26 L236 28 C252 29, 266 42, 276 58 L286 68 C292 74, 292 88, 286 96 L272 98 L44 98 Z"
            fill={`url(#${gradId})`}
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
          {/* Windows */}
          <path
            d="M104 58 L130 35 C136 31, 146 31, 166 31 L166 58 Z"
            fill="#1E293B"
            opacity="0.88"
          />
          <path
            d="M174 31 L228 32 C240 33, 250 42, 260 58 L174 58 Z"
            fill="#1E293B"
            opacity="0.88"
          />
          {/* Roof rails */}
          <path d="M132 25 L234 26" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          {/* Headlight & Grille */}
          <path d="M38 72 L56 70 L52 79 L37 79 Z" fill="#E0F2FE" stroke="#64748B" />
          <path d="M276 66 L288 70 L287 78 L274 76 Z" fill="#EF4444" opacity="0.85" />
          {/* Wheel arches */}
          <path d="M62 98 A24 24 0 0 1 110 98" fill="#0F172A" />
          <path d="M210 98 A24 24 0 0 1 258 98" fill="#0F172A" />
        </g>
      ) : (
        <g>
          {/* Sedan / Luxury Silhouette */}
          <path
            d="M30 94 C28 82, 38 72, 58 68 L98 63 L134 38 C144 32, 162 31, 192 31 C218 31, 240 42, 262 60 L284 67 C292 70, 294 84, 288 94 L274 97 L40 97 Z"
            fill={`url(#${gradId})`}
            stroke={bodyType === 'luxury' ? '#64748B' : '#94A3B8'}
            strokeWidth="1.5"
          />
          {/* Windows */}
          <path
            d="M108 61 L138 39 C145 35, 158 35, 174 35 L174 61 Z"
            fill="#0F172A"
            opacity="0.88"
          />
          <path
            d="M181 35 L196 35 C216 35, 234 44, 250 61 L181 61 Z"
            fill="#0F172A"
            opacity="0.88"
          />
          {/* Character line */}
          <path
            d="M60 76 L264 72"
            stroke="#94A3B8"
            strokeWidth="1.2"
            opacity="0.7"
          />
          {/* Headlight & Taillight */}
          <path d="M32 76 L54 73 L50 82 L31 82 Z" fill="#E0F2FE" stroke="#64748B" />
          <path d="M276 70 L289 72 L288 80 L274 79 Z" fill="#EF4444" opacity="0.85" />
          {/* Wheel arches */}
          <path d="M62 97 A22 22 0 0 1 106 97" fill="#0F172A" />
          <path d="M214 97 A22 22 0 0 1 258 97" fill="#0F172A" />
        </g>
      )}

      {/* Front Wheel */}
      <g transform="translate(86, 98)">
        <circle r="20" fill="#1E293B" />
        <circle r="13" fill="#E2E8F0" />
        <circle r="5" fill="#475569" />
        <path d="M-11 0 L11 0 M0 -11 L0 11 M-8 -8 L8 8 M-8 8 L8 -8" stroke="#64748B" strokeWidth="1.5" />
      </g>

      {/* Rear Wheel */}
      <g transform="translate(234, 98)">
        <circle r="20" fill="#1E293B" />
        <circle r="13" fill="#E2E8F0" />
        <circle r="5" fill="#475569" />
        <path d="M-11 0 L11 0 M0 -11 L0 11 M-8 -8 L8 8 M-8 8 L8 -8" stroke="#64748B" strokeWidth="1.5" />
      </g>
    </svg>
  );
};
