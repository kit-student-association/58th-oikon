'use client';

import { ReactNode } from 'react';
import { CommitteeId, ScreenId } from '@/types';
import { useApp } from '@/context/AppContext';

interface ScreenProps {
  id: ScreenId;
  children: ReactNode;
  committeeStyle?: CommitteeId | null;
  className?: string;
}

export default function Screen({ id, children, committeeStyle, className = '' }: ScreenProps) {
  const { currentScreen } = useApp();
  const isActive = currentScreen === id;

  const committeeClass = committeeStyle ?? '';

  return (
    <div
      className={`screen ${isActive ? 'active' : ''} ${committeeClass} ${className}`}
    >
      {children}
    </div>
  );
}
