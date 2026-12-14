import React from 'react';
import { WaslLogo } from '../components/WaslLogo';

interface SplashPageProps {
  onContinue: () => void;
}

export const SplashPage: React.FC<SplashPageProps> = ({ onContinue }) => {
  return (
    <button
      type="button"
      onClick={onContinue}
      aria-label="Enter Wasl platform"
      className="wasl-pressable flex-1 w-full bg-white flex flex-col items-center justify-center p-10 min-h-[600px] cursor-pointer wasl-pop-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5D44]"
    >
      <div className="flex flex-col items-center justify-center gap-6 my-auto">
        <WaslLogo className="w-48 h-32 sm:w-56 sm:h-36" showText textSize="lg" />
      </div>
      <span className="text-xs text-[#55665C]/80 tracking-wide pb-2">
        Tap anywhere to continue
      </span>
    </button>
  );
};
