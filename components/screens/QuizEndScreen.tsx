'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function QuizEndScreen() {
  const { submitQuiz } = useApp();

  return (
    <Screen id="quiz-end" className="quizEndScreen">
      <ScreenLabel label="/quiz/17:30~" />
      <BackButton to="home" />
      <div className="content">
        <div className="endTitle">以下の内容で送信しますか？</div>
        <button className="submitButton" onClick={submitQuiz}>
          送信
        </button>
      </div>
    </Screen>
  );
}
