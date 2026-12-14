import React from 'react';

interface WaslLogoProps {
  className?: string;
  showText?: boolean;
  textSize?: 'sm' | 'md' | 'lg';
}

export const WaslLogo: React.FC<WaslLogoProps> = ({
  className = 'w-14 h-10',
  showText = false,
  textSize = 'sm',
}) => {
  const wordmarkClass =
    textSize === 'lg'
      ? 'text-3xl tracking-[0.42em] pl-[0.42em] mt-1'
      : textSize === 'md'
        ? 'text-lg tracking-[0.36em] pl-[0.36em] mt-0.5'
        : 'text-[11px] tracking-[0.34em] pl-[0.34em] -mt-0.5';

  return (
    <div className="inline-flex flex-col items-center justify-center shrink-0 select-none">
      <svg
        viewBox="0 0 120 78"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Lower-left chain link */}
        <path
          d="M52 29.5L47.5 26.8C40.5 22.6 31.3 25 27.1 32L21.5 41.3C17.3 48.3 19.7 57.5 26.7 61.7C33.7 65.9 42.9 63.5 47.1 56.5L52.7 47.2C56.3 41.2 55 33.6 50 29"
          stroke="#224D35"
          strokeWidth="3.6"
          strokeLinecap="round"
        />

        {/* Upper-right chain link interlocking */}
        <path
          d="M50 47.5L54.5 50.2C61.5 54.4 70.7 52 74.9 45L80.5 35.7C84.7 28.7 82.3 19.5 75.3 15.3C68.3 11.1 59.1 13.5 54.9 20.5L49.3 29.8C45.7 35.8 47 43.4 52 48"
          stroke="#224D35"
          strokeWidth="3.6"
          strokeLinecap="round"
        />

        {/* Two horizontal stitch/slider accents below right */}
        <line
          x1="62"
          y1="57"
          x2="84"
          y2="57"
          stroke="#466D56"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="69"
          cy="57"
          r="3.2"
          fill="#FFFFFF"
          stroke="#224D35"
          strokeWidth="2"
        />

        <line
          x1="62"
          y1="66"
          x2="84"
          y2="66"
          stroke="#466D56"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="77"
          cy="66"
          r="3.2"
          fill="#FFFFFF"
          stroke="#224D35"
          strokeWidth="2"
        />
      </svg>
      {showText && (
        <span
          className={`font-semibold text-[#9E6848] ${wordmarkClass}`}
          style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          Wasl
        </span>
      )}
    </div>
  );
};
