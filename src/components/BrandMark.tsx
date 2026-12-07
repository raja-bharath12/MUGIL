interface BrandMarkProps {
  size?: number;
}

export function BrandMark({ size = 40 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="6" fill="#121110" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="5"
        stroke="#E0A94F"
        strokeOpacity="0.48"
        strokeWidth="1.5"
      />
      <path
        d="M16 42h32a9.5 9.5 0 0 0 1.4-18.9A13.5 13.5 0 0 0 21.2 20a9.5 9.5 0 0 0-5.2 22Z"
        stroke="#F5F2EB"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <line x1="25" y1="30" x2="25" y2="38" stroke="#E0A94F" strokeWidth="2.8" strokeLinecap="square" />
      <line x1="32" y1="24" x2="32" y2="38" stroke="#E0A94F" strokeWidth="2.8" strokeLinecap="square" />
      <line x1="39" y1="28" x2="39" y2="38" stroke="#E0A94F" strokeWidth="2.8" strokeLinecap="square" />
    </svg>
  );
}
