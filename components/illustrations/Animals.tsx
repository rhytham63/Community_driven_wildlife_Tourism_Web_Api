import type { SVGProps } from "react";

type AnimalProps = SVGProps<SVGSVGElement>;

export function Tiger(props: AnimalProps) {
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" {...props}>
      <path
        d="M110 118c30 6 40-20 26-38"
        fill="none"
        stroke="#EE8A3B"
        strokeWidth={10}
        strokeLinecap="round"
      />
      <circle cx="136" cy="80" r="6" fill="#3B2A20" />

      <ellipse cx="80" cy="108" rx="34" ry="38" fill="#EE8A3B" />
      <ellipse cx="80" cy="116" rx="19" ry="25" fill="#FBEEDC" />
      <rect x="56" y="112" width="16" height="38" rx="8" fill="#EE8A3B" />
      <rect x="88" y="112" width="16" height="38" rx="8" fill="#EE8A3B" />
      <ellipse cx="64" cy="147" rx="10" ry="6" fill="#FBEEDC" />
      <ellipse cx="96" cy="147" rx="10" ry="6" fill="#FBEEDC" />

      <g stroke="#3B2A20" strokeWidth={3.5} strokeLinecap="round" fill="none">
        <path d="M50 96l12 4" />
        <path d="M46 110l13 3" />
        <path d="M50 124l12 0" />
        <path d="M110 96l-12 4" />
        <path d="M114 110l-13 3" />
        <path d="M110 124l-12 0" />
      </g>

      <circle cx="80" cy="62" r="32" fill="#EE8A3B" />
      <circle cx="54" cy="41" r="11" fill="#EE8A3B" />
      <circle cx="106" cy="41" r="11" fill="#EE8A3B" />
      <circle cx="54" cy="42" r="5.5" fill="#F7CDA4" />
      <circle cx="106" cy="42" r="5.5" fill="#F7CDA4" />

      <g stroke="#3B2A20" strokeWidth={3.5} strokeLinecap="round">
        <path d="M80 32v11" />
        <path d="M68 35l3 10" />
        <path d="M92 35l-3 10" />
        <path d="M48 58l11 3" />
        <path d="M112 58l-11 3" />
      </g>

      <circle cx="65" cy="73" r="12" fill="#FBEEDC" />
      <circle cx="95" cy="73" r="12" fill="#FBEEDC" />
      <ellipse cx="80" cy="76" rx="17" ry="13" fill="#FBEEDC" />
      <circle cx="68" cy="61" r="3.2" fill="#33231C" />
      <circle cx="92" cy="61" r="3.2" fill="#33231C" />
      <path d="M74 70Q80 66 86 70 84 77 80 78 76 77 74 70Z" fill="#4A2E22" />
      <path
        d="M80 78q-5 6-10 3M80 78q5 6 10 3"
        fill="none"
        stroke="#4A2E22"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Rhino(props: AnimalProps) {
  return (
    <svg viewBox="0 0 220 150" aria-hidden="true" {...props}>
      <path
        d="M186 80c14 6 16 24 8 38"
        fill="none"
        stroke="#8B9DA9"
        strokeWidth={5}
        strokeLinecap="round"
      />

      <rect x="150" y="108" width="17" height="36" rx="7" fill="#7A8C98" />
      <rect x="96" y="110" width="16" height="34" rx="7" fill="#7A8C98" />
      <rect x="166" y="106" width="19" height="40" rx="8" fill="#8B9DA9" />
      <rect x="110" y="108" width="18" height="38" rx="8" fill="#8B9DA9" />

      <ellipse cx="128" cy="86" rx="58" ry="37" fill="#8B9DA9" />
      <ellipse cx="118" cy="66" rx="30" ry="22" fill="#8B9DA9" />
      <ellipse cx="66" cy="98" rx="30" ry="23" fill="#8B9DA9" />
      <ellipse cx="44" cy="110" rx="14" ry="11" fill="#8B9DA9" />

      <path
        d="M34 102c-4-18-2-36 6-48 4 16 8 34 6 46z"
        fill="#74858F"
      />
      <path d="M54 96c-2-10 0-18 4-24 3 8 4 18 4 24z" fill="#7C8D97" />

      <g transform="rotate(-32 84 74)">
        <ellipse cx="84" cy="74" rx="10" ry="6.5" fill="#7C8D97" />
        <ellipse cx="84" cy="75" rx="5" ry="3" fill="#5F707C" />
      </g>

      <circle cx="74" cy="92" r="2.6" fill="#2F3B44" />
      <path
        d="M30 112q6 4 12 2"
        fill="none"
        stroke="#6C7D89"
        strokeWidth={2}
        strokeLinecap="round"
      />

      <g fill="none" stroke="#7A8C98" strokeWidth={2.5} strokeLinecap="round">
        <path d="M150 70q10 10 6 24" />
        <path d="M98 74q6 12 2 26" />
      </g>
    </svg>
  );
}
