import React from 'react';
import { ChevronLeft, RotateCcw } from 'lucide-react';
import { WaslLogo } from './WaslLogo';
import { PressButton } from './PressButton';

export type AppRole = 'splash' | 'welcome' | 'donor' | 'beneficiary' | 'admin';

interface AppShellProps {
  activeRole: AppRole;
  onSelectRole: (role: AppRole) => void;
  onResetDemo: () => void;
  pageTitle?: string;
  onBack?: () => void;
  headerVariant?: 'white' | 'sage' | 'mint';
  bottomNav?: React.ReactNode;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeRole,
  onSelectRole,
  onResetDemo,
  pageTitle,
  onBack,
  headerVariant = 'white',
  bottomNav,
  children,
}) => {
  const headerBg =
    headerVariant === 'sage'
      ? 'bg-[#A4B7A7] text-[#2E5D44] border-transparent'
      : headerVariant === 'mint'
        ? 'bg-[#DDE8DE] text-[#17241D] border-transparent'
        : 'bg-white text-[#2E5D44] border-[#EEF3EF]';

  return (
    <div className="min-h-screen bg-[#EEF3EF] text-[#17241D] flex flex-col">
      {/* Persistent Platform Role Switcher Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D5E0D8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectRole('splash')}
            className="flex items-center gap-2 text-lg font-extrabold text-[#17241D] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <WaslLogo className="w-8 h-6" />
            <span>Wasl</span>
          </button>

          <nav
            aria-label="Switch platform portal"
            className="flex items-center gap-1.5 p-1 bg-[#EEF3EF] rounded-xl overflow-x-auto"
          >
            {(
              [
                { id: 'welcome', label: 'Home' },
                { id: 'donor', label: 'Doner' },
                { id: 'beneficiary', label: 'Shoping' },
                { id: 'admin', label: 'Admin' },
              ] as { id: AppRole; label: string }[]
            ).map((item) => {
              const active = activeRole === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectRole(item.id)}
                  className={`wasl-pressable px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#2E5D44] text-white shadow-sm'
                      : 'text-[#55665C] hover:text-[#17241D]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <PressButton
            variant="ghost"
            className="px-2.5 py-1.5 text-xs hidden sm:inline-flex"
            onClick={onResetDemo}
            title="Restore default sample data"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </PressButton>
        </div>
      </header>

      {/* Single Active App Page Container */}
      <main className="flex-1 flex flex-col items-center justify-start sm:py-6 sm:px-4">
        <div className="w-full max-w-md sm:max-w-lg bg-white sm:rounded-3xl sm:border sm:border-[#D5E0D8] sm:shadow-sm overflow-hidden flex flex-col flex-1 sm:flex-initial sm:min-h-[680px]">
          {/* Dedicated App Page Header matching Figma (< on left, centered title) */}
          {pageTitle && (
            <div
              className={`px-4 py-3.5 border-b grid grid-cols-[40px_1fr_40px] items-center shrink-0 ${headerBg}`}
            >
              <div>
                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    aria-label="Back"
                    className="wasl-pressable w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:bg-black/5 text-[#2E5D44]"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                )}
              </div>
              <h1 className="text-base sm:text-lg font-semibold text-center truncate">
                {pageTitle}
              </h1>
              <div />
            </div>
          )}

          {/* Page Content */}
          <div className="flex-1 flex flex-col">{children}</div>

          {/* Real App Bottom Navigation Bar */}
          {bottomNav && (
            <div className="sticky bottom-0 z-30 shrink-0">{bottomNav}</div>
          )}
        </div>
      </main>
    </div>
  );
};
