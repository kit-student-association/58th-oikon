'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function QuizScreen() {
  const { startQuiz } = useApp();

  return (
    <Screen id="quiz" className="quizScreen">
      <ScreenLabel label="/quiz" />
      <BackButton to="home" />
      <div className="quizTitle">quiz</div>
      <div className="quizSubtitle">to be continue</div>
      <div className="quizTime">17:30</div>
      <div className="quizTimeLabel">click start</div>
      <button className="startQuizButton" onClick={startQuiz}>
        START
      </button>
    </Screen>
  );
}
