import React from 'react';

interface MonogramBadgeProps {
  initials: string;
  variant?: 'forest' | 'brown' | 'olive' | 'terracotta';
  size?: 'sm' | 'md' | 'lg';
  label: string;
}

export const MonogramBadge: React.FC<MonogramBadgeProps> = ({
  initials,
  variant = 'forest',
  size = 'md',
  label,
}) => {
  const variantClasses: Record<NonNullable<MonogramBadgeProps['variant']>, string> = {
    forest: 'bg-forest text-off-white border-olive/40',
    brown: 'bg-brown text-off-white border-terracotta/40',
    olive: 'bg-secondary-container text-forest border-olive/50',
    terracotta: 'bg-tertiary-container text-brown border-terracotta/40',
  };

  const sizeClasses: Record<NonNullable<MonogramBadgeProps['size']>, string> = {
    sm: 'w-10 h-10 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-14 h-14 text-base',
  };

  return (
    <div
      role="img"
      aria-label={label}
      className={`rounded-full border flex items-center justify-center font-headline font-bold tracking-tight shrink-0 select-none ${variantClasses[variant]} ${sizeClasses[size]}`}
    >
      {initials}
    </div>
  );
};
