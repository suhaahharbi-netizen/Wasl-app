import React from 'react';
import { WaslLogo } from '../components/WaslLogo';
import { CornerClouds, HangerHeartArt } from '../components/WaslArtwork';
import { PressButton } from '../components/PressButton';
import { AppRole } from '../components/AppShell';

interface RoleSelectPageProps {
  onChooseRole: (role: Exclude<AppRole, 'welcome' | 'splash'>) => void;
}

export const RoleSelectPage: React.FC<RoleSelectPageProps> = ({
  onChooseRole,
}) => {
  return (
    <div className="flex-1 flex flex-col justify-between bg-white relative overflow-hidden min-h-[640px] wasl-pop-in">
      <CornerClouds />

      <div className="relative z-10 px-6 sm:px-10 pt-16 pb-24 flex-1 flex flex-col items-center justify-center gap-8">
        {/* Top Centered Wasl Logo */}
        <div className="flex justify-center">
          <WaslLogo className="w-28 h-20" showText textSize="md" />
        </div>

        {/* Exact 3 Role Buttons from Figma: Doner | Shoping | Admin */}
        <div className="w-full max-w-xs sm:max-w-sm space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <PressButton
              variant="primary"
              className="py-2.5 px-4 text-sm font-semibold rounded-md bg-[#2E5D44] hover:bg-[#224733] text-white"
              onClick={() => onChooseRole('donor')}
            >
              Doner
            </PressButton>

            <button
              type="button"
              onClick={() => onChooseRole('beneficiary')}
              className="wasl-pressable py-2.5 px-4 text-sm font-semibold rounded-md bg-[#D95525] hover:bg-[#BE451A] text-white cursor-pointer whitespace-nowrap"
            >
              Shoping
            </button>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => onChooseRole('admin')}
              className="wasl-pressable w-1/2 py-2.5 px-4 text-sm font-semibold rounded-md bg-[#E1E8E2] hover:bg-[#D1DDD3] text-[#7D8C81] hover:text-[#17241D] cursor-pointer whitespace-nowrap"
            >
              Admin
            </button>
          </div>
        </div>

        {/* Continuous Single-Line Hanger + Heart Sketch */}
        <div className="flex justify-center pt-1">
          <HangerHeartArt className="w-64 sm:w-72 h-auto" />
        </div>
      </div>
    </div>
  );
};
