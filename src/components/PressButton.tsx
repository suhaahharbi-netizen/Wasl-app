import React, { useCallback, useState } from 'react';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface PressButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  rippleColor?: string;
  children: React.ReactNode;
}

export const PressButton: React.FC<PressButtonProps> = ({
  variant = 'primary',
  rippleColor,
  className = '',
  onClick,
  onPointerDown,
  children,
  disabled,
  ...rest
}) => {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const triggerRipple = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (disabled) return;
      const button = e.currentTarget;
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2.1;
      const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
      const y = e.clientY ? e.clientY - rect.top : rect.height / 2;
      const id = Date.now() + Math.random();

      setRipples((prev) => [...prev.slice(-3), { id, x, y, size }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 540);
    },
    [disabled]
  );

  const variantClasses: Record<NonNullable<PressButtonProps['variant']>, string> = {
    primary:
      'bg-[#2E5D44] text-white hover:bg-[#224733] shadow-sm hover:shadow active:shadow-inner border border-transparent',
    secondary:
      'bg-[#EEF3EF] text-[#17241D] hover:bg-[#DCE7DF] border border-[#D5E0D8]',
    outline:
      'bg-white text-[#2E5D44] hover:bg-[#EEF3EF] border border-[#2E5D44]/35 hover:border-[#2E5D44]',
    danger:
      'bg-[#FFF4F1] text-[#C44D2B] hover:bg-[#FCE6DF] border border-[#C44D2B]/30',
    ghost:
      'bg-transparent text-[#55665C] hover:text-[#17241D] hover:bg-[#EEF3EF] border border-transparent',
  };

  const defaultRipple =
    variant === 'primary' ? 'rgba(255, 255, 255, 0.34)' : 'rgba(46, 93, 68, 0.2)';

  return (
    <button
      {...rest}
      disabled={disabled}
      onPointerDown={(e) => {
        triggerRipple(e);
        onPointerDown?.(e);
      }}
      onClick={onClick}
      className={`wasl-pressable inline-flex items-center justify-center gap-2 rounded-xl font-medium whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5D44] ${variantClasses[variant]} ${className}`}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="wasl-ripple-wave"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            backgroundColor: rippleColor || defaultRipple,
          }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};
