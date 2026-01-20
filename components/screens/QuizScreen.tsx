'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';
import styles from './QuizScreen.module.css';

export default function QuizScreen() {
  const { startQuiz } = useApp();

  return (
    <Screen id="quiz" className={styles.quizScreen}>
      <ScreenLabel label="/quiz" />
      <BackButton to="home" />
      <div className={styles.quizTitle}>quiz</div>
      <div className={styles.quizSubtitle}>to be continue</div>
      <div className={styles.quizTime}>17:30</div>
      <div className={styles.quizTimeLabel}>click start</div>
      <button className={styles.startQuizButton} onClick={startQuiz}>
        START
      </button>
    </Screen>
  );
}
