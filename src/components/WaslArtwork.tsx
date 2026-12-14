import React from 'react';

/** Organic terracotta & deep-green corner cloud shapes from the Role Select & Operation Successful screens */
export const CornerClouds: React.FC = () => (
  <>
    {/* Top-left terracotta cloud */}
    <svg
      viewBox="0 0 180 120"
      className="w-40 sm:w-48 h-auto absolute top-0 left-0 pointer-events-none select-none"
      aria-hidden="true"
    >
      <path
        d="M0 0H170C168 28 148 44 128 42C122 65 98 78 76 70C64 95 32 106 0 96V0Z"
        fill="#D95525"
      />
    </svg>

    {/* Top-right terracotta cloud */}
    <svg
      viewBox="0 0 140 160"
      className="w-28 sm:w-36 h-auto absolute top-0 right-0 pointer-events-none select-none"
      aria-hidden="true"
    >
      <path
        d="M140 0V145C110 142 94 120 96 96C72 90 60 66 68 44C46 38 34 18 38 0H140Z"
        fill="#D95525"
      />
    </svg>

    {/* Bottom scalloped terracotta & forest green clouds */}
    <svg
      viewBox="0 0 420 120"
      preserveAspectRatio="none"
      className="w-full h-24 sm:h-28 absolute bottom-0 inset-x-0 pointer-events-none select-none"
      aria-hidden="true"
    >
      <path
        d="M0 120V38C28 24 62 34 74 62C96 42 134 46 150 74C178 44 232 48 256 80C284 54 328 56 346 84C368 42 400 28 420 42V120H0Z"
        fill="#D95525"
      />
      <path
        d="M105 120C114 82 152 68 184 88C204 60 250 62 270 92C296 76 334 86 346 120H105Z"
        fill="#2E5D44"
      />
    </svg>
  </>
);

/** Continuous single-line hanger & heart sketch matching the Figma screen */
export const HangerHeartArt: React.FC<{ className?: string }> = ({
  className = 'w-64 h-40',
}) => (
  <svg
    viewBox="0 0 280 155"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Hanger hook */}
    <path
      d="M84 42C82 32 90 25 99 27C107 29 109 39 102 44L97 49"
      stroke="#1C2420"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Layered continuous hanger loops */}
    <path
      d="M97 49L18 92C10 96 12 106 22 104L178 68C190 65 186 52 172 52L97 49Z"
      stroke="#1C2420"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    <path
      d="M97 53L28 112C20 119 25 128 36 125L188 86C198 83 200 72 188 70L97 53Z"
      stroke="#1C2420"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Trailing swirl into heart */}
    <path
      d="M148 92C168 108 198 114 218 98C226 91 232 78 228 68"
      stroke="#1C2420"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M235 66C231 54 216 53 211 65C206 77 224 91 229 102C239 92 257 81 255 67C253 55 240 55 235 66Z"
      stroke="#1C2420"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const MenCategoryIcon: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    {/* T-shirt */}
    <path
      d="M16 14L26 10C28 13 31 14 34 10L44 14L50 24L43 28L40 23V44H20V23L17 28L10 24L16 14Z"
      stroke="#17241D"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Trousers */}
    <path
      d="M48 34H66L68 68H59L57 46L55 68H46L48 34Z"
      stroke="#17241D"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  </svg>
);

export const WomenCategoryIcon: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <path
      d="M31 12L36 17H44L49 12L56 18L50 32L63 66C52 70 28 70 17 66L30 32L24 18L31 12Z"
      stroke="#17241D"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M30 33H50"
      stroke="#17241D"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M35 33L31 66M45 33L49 66"
      stroke="#17241D"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const KidsCategoryIcon: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <path
      d="M27 14L34 12C36 16 44 16 46 12L53 14L63 24L57 32L52 28V64C52 67 44 68 42 63L40 57L38 63C36 68 28 67 28 64V28L23 32L17 24L27 14Z"
      stroke="#17241D"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <rect
      x="34"
      y="34"
      width="12"
      height="11"
      rx="2"
      stroke="#17241D"
      strokeWidth="2"
    />
  </svg>
);

export const AdminBoxReviewIcon: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 26L36 16L56 26V50L36 60L16 50V26Z"
      fill="#F4B254"
      stroke="#17241D"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M16 26L36 36L56 26M36 36V60"
      stroke="#17241D"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M16 26L8 18L28 9L36 16M56 26L64 18L44 9L36 16"
      fill="#F9D08B"
      stroke="#17241D"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const AdminRequestsBoxesIcon: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
    <path
      d="M22 14L36 8L50 14V28L36 34L22 28V14Z"
      fill="#F7FAFC"
      stroke="#17241D"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M10 34L24 28L38 34V50L24 56L10 50V34Z"
      fill="#EEF3EF"
      stroke="#17241D"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M34 36L48 30L62 36V52L48 58L34 52V36Z"
      fill="#FFFFFF"
      stroke="#17241D"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const AdminUsersGroupIcon: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
    {/* Back left */}
    <circle cx="20" cy="28" r="6" fill="#5CB85C" />
    <path d="M10 48C10 41 14 37 20 37C26 37 30 41 30 48" fill="#5CB85C" />
    {/* Back right */}
    <circle cx="52" cy="28" r="6" fill="#4A90E2" />
    <path d="M42 48C42 41 46 37 52 37C58 37 62 41 62 48" fill="#4A90E2" />
    {/* Front center */}
    <circle cx="36" cy="24" r="7.5" fill="#E89E3C" />
    <path d="M22 52C22 42 28 36 36 36C44 36 50 42 50 52" fill="#2E5D44" />
  </svg>
);

export const AdminApprovedCheckIcon: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
    <circle
      cx="36"
      cy="36"
      r="24"
      fill="#EEF6FF"
      stroke="#3B82F6"
      strokeWidth="3"
    />
    <path
      d="M25 36.5L32.5 44L48 28.5"
      stroke="#3B82F6"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
