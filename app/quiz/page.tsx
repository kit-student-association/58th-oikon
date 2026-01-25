import ScreenLabel from '@/components/ScreenLabel';
import baseStyles from '../route-screen.module.css';
import quizStyles from '@/components/screens/QuizScreen.module.css';

export default function QuizPage() {
  return (
    <main className={`${baseStyles.screen} ${quizStyles.quizScreen}`}>
      <ScreenLabel label="/quiz" />
      <div className={quizStyles.quizTitle}>quiz</div>
      <div className={quizStyles.quizSubtitle}>to be continue</div>
      <div className={quizStyles.quizTime}>17:30</div>
      <div className={quizStyles.quizTimeLabel}>click start</div>
      <button className={quizStyles.startQuizButton} type="button">
        START
      </button>
    </main>
  );
}
