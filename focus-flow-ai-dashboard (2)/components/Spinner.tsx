
import React from 'react';

interface SpinnerProps {
  size?: 'sm' | 'md';
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md' }) => {
  const sizeClasses = size === 'sm' ? 'h-4 w-4 border-2' : 'h-8 w-8 border-4';
  return (
    <div className={`
      ${sizeClasses}
      rounded-full
      border-sky-400
      border-t-transparent
      animate-spin
    `}
    style={{ borderTopColor: 'transparent' }}>
    </div>
  );
};
