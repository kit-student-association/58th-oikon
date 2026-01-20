'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import styles from './QuizCompleteScreen.module.css';

export default function QuizCompleteScreen() {
  const { returnHome } = useApp();

  return (
    <Screen id="quiz-complete" className={styles.quizCompleteScreen}>
      <ScreenLabel label="/quiz/17:30~" />
      <div className={styles.content}>
        <div className={styles.endTitle}>quiz</div>
        <div className={styles.endMessage}>
          Thank you
          <br />
          for much!!
        </div>
        <button className={styles.submitButton} onClick={returnHome}>
          ホームに戻る
        </button>
      </div>
    </Screen>
  );
}
