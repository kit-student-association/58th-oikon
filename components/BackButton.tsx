'use client';

import { useApp } from '@/context/AppContext';
import { ScreenId } from '@/types';

interface BackButtonProps {
  to: ScreenId;
  customAction?: () => void;
  hidden?: boolean;
}

export default function BackButton({ to, customAction, hidden = false }: BackButtonProps) {
  const { goToScreen } = useApp();

  if (hidden) {
    return <button className="backButton backButtonHidden">←</button>;
  }

  const handleClick = () => {
    if (customAction) {
      customAction();
    } else {
      goToScreen(to);
    }
  };

  return (
    <button className="backButton" onClick={handleClick}>
      ←
    </button>
  );
}
