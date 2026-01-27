'use client';

import { useApp } from '@/context/AppContext';
import { useQuiz } from '@/context/QuizContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function QuizScreen() {
  const { goToScreen, quizCompleted } = useApp();
  const { nickname, isNicknameLoading } = useQuiz();

  const handleStartClick = () => {
    if (quizCompleted) return;

    if (nickname) {
      // Already has nickname, go directly to question screen
      goToScreen('quiz-question');
    } else {
      // Need to set nickname first
      goToScreen('quiz-nickname');
    }
  };

  return (
    <Screen id="quiz" className="quizScreen">
      <ScreenLabel label="/quiz" />
      <BackButton to="home" />
      <div className="quizTitle">quiz</div>
      <div className="quizSubtitle">to be continue</div>
      <div className="quizTime">17:30</div>
      <div className="quizTimeLabel">click start</div>
      <button
        className="startQuizButton"
        onClick={handleStartClick}
        disabled={isNicknameLoading || quizCompleted}
      >
        {isNicknameLoading ? '読み込み中...' : 'START'}
      </button>
    </Screen>
  );
}
