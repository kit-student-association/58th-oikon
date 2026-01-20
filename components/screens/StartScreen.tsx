'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import styles from './StartScreen.module.css';

export default function StartScreen() {
  const { goToScreen } = useApp();

  return (
    <Screen id="start" className={styles.startScreen}>
      <ScreenLabel label="/start" />
      <div className={styles.content}>
        <div className={styles.title}>
          第58期学友会
          <br />
          追い出しコンパ
        </div>
        <div className={styles.clickStart} onClick={() => goToScreen('home')}>
          click start
        </div>
      </div>
    </Screen>
  );
}
