export function BrandLogo({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="brand-logo-svg"
    >
      <rect width="64" height="64" rx="15" fill="var(--brand-crest-bg)" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="13.5"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.5"
      />
      {/* Left cerebral hemisphere outline */}
      <path
        d="M23.5 16.5C16.8 16.5 11.5 21.8 11.5 28.5C11.5 32.9 13.8 36.8 17.4 38.8C17.9 43.9 22 47.5 27.2 47.5H29.5V16.5H23.5Z"
        stroke="#F7F6F2"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Right cerebral hemisphere outline */}
      <path
        d="M40.5 16.5C47.2 16.5 52.5 21.8 52.5 28.5C52.5 32.9 50.2 36.8 46.6 38.8C46.1 43.9 42 47.5 36.8 47.5H34.5V16.5H40.5Z"
        stroke="#F7F6F2"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Subtle cortical sulci */}
      <path
        d="M17 24.5C19.5 24.5 21.5 26 22.5 27.5M47 24.5C44.5 24.5 42.5 26 41.5 27.5"
        stroke="rgba(247,246,242,0.55)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Brainstem pillar */}
      <path
        d="M29.5 47.5V53M34.5 47.5V53"
        stroke="#F7F6F2"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* ICP P1-P2-P3 pulse wave */}
      <path
        d="M11 35H19L23 23L27.5 37.5L31.5 27.5L35.5 34.5L39.5 31L43.5 35H53"
        stroke="#F2B84B"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
