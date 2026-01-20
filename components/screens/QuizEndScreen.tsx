'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';
import styles from './QuizEndScreen.module.css';

export default function QuizEndScreen() {
  const { submitQuiz } = useApp();

  return (
    <Screen id="quiz-end" className={styles.quizEndScreen}>
      <ScreenLabel label="/quiz/17:30~" />
      <BackButton to="home" />
      <div className={styles.content}>
        <div className={styles.endTitle}>以下の内容で送信しますか？</div>
        <button className={styles.submitButton} onClick={submitQuiz}>
          送信
        </button>
      </div>
    </Screen>
  );
}
