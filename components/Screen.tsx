'use client';

import { ReactNode } from 'react';
import { CommitteeId, ScreenId } from '@/types';
import { useApp } from '@/context/AppContext';
import styles from './Screen.module.css';

interface ScreenProps {
  id: ScreenId;
  children: ReactNode;
  committeeStyle?: CommitteeId | null;
  className?: string;
}

export default function Screen({ id, children, committeeStyle, className = '' }: ScreenProps) {
  const { currentScreen } = useApp();
  const isActive = currentScreen === id;

  const committeeClass = committeeStyle ? styles[committeeStyle] : '';

  return (
    <div
      className={`${styles.screen} ${isActive ? styles.active : ''} ${committeeClass} ${className}`}
    >
      {children}
    </div>
  );
}
