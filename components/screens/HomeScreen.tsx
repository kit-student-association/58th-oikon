'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import styles from './HomeScreen.module.css';

export default function HomeScreen() {
  const { goToScreen, quizCompleted } = useApp();

  return (
    <Screen id="home" className={styles.homeScreen}>
      <ScreenLabel label="/home" />
      <div className={styles.menuTitle}>menu</div>
      <div className={styles.menuGrid}>
        <button
          className={`${styles.menuButton} ${quizCompleted ? styles.disabled : ''}`}
          onClick={() => goToScreen('quiz')}
          disabled={quizCompleted}
        >
          quiz
        </button>
        <button className={styles.menuButton} onClick={() => goToScreen('flow')}>
          flow
        </button>
        <button className={styles.menuButton} onClick={() => goToScreen('picture')}>
          picture
        </button>
        <button className={styles.menuButton} onClick={() => goToScreen('move')}>
          move
        </button>
      </div>
    </Screen>
  );
}
