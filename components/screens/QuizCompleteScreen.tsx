'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';

export default function QuizCompleteScreen() {
  const { returnHome } = useApp();

  return (
    <Screen id="quiz-complete" className="quizCompleteScreen">
      <ScreenLabel label="/quiz/17:30~" />
      <div className="content">
        <div className="endTitle">quiz</div>
        <div className="endMessage">
          Thank you
          <br />
          for much!!
        </div>
        <button className="submitButton" onClick={returnHome}>
          ホームに戻る
        </button>
      </div>
    </Screen>
  );
}
