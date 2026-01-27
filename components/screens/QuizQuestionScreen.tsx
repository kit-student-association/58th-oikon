'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function QuizQuestionScreen() {
  const { currentQuestion, nextQuestion } = useApp();

  return (
    <Screen id="quiz-question" className="quizQuestionScreen">
      <ScreenLabel label="/quiz/17:30~" />
      <BackButton to="home" hidden />
      <div className="questionTitle">
        quiz
        <br />
        question {currentQuestion}
      </div>
      <div className="answerGrid">
        {[1, 2, 3, 4].map((num) => (
          <button key={num} className="answerButton" onClick={nextQuestion}>
            {num}
          </button>
        ))}
      </div>
    </Screen>
  );
}
