'use client';

import { useApp } from '@/context/AppContext';
import { ScreenId } from '@/types';
import styles from './BackButton.module.css';

interface BackButtonProps {
  to: ScreenId;
  customAction?: () => void;
  hidden?: boolean;
}

export default function BackButton({ to, customAction, hidden = false }: BackButtonProps) {
  const { goToScreen } = useApp();

  if (hidden) {
    return <button className={`${styles.backButton} ${styles.hidden}`}>←</button>;
  }

  const handleClick = () => {
    if (customAction) {
      customAction();
    } else {
      goToScreen(to);
    }
  };

  return (
    <button className={styles.backButton} onClick={handleClick}>
      ←
    </button>
  );
}
