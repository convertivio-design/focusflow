
import React from 'react';

interface DropIndicatorProps {
  isVisible: boolean;
}

export const DropIndicator: React.FC<DropIndicatorProps> = ({ isVisible }) => {
  if (!isVisible) return null;
  return (
    <div className="my-1 h-1 w-full bg-sky-400 rounded-full animate-pulse" />
  );
};
