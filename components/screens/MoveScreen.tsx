'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';
import styles from './MoveScreen.module.css';

export default function MoveScreen() {
  const { goToScreen } = useApp();

  return (
    <Screen id="move" className={styles.moveScreen}>
      <ScreenLabel label="/move" />
      <BackButton to="home" />
      <div className={styles.moveTitle}>move</div>
      <div className={styles.moveGrid}>
        <button className={styles.moveButton} onClick={() => goToScreen('move-detail')}>
          OB.OG
        </button>
        <button className={styles.moveButton} onClick={() => goToScreen('message')}>
          message
        </button>
      </div>
    </Screen>
  );
}
