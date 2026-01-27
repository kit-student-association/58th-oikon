'use client';

import { useQuizState } from '@/hooks/useQuizState';
import { useQuizQuestions } from '@/hooks/useQuizQuestions';
import { useTimer } from '@/hooks/useTimer';

export default function SlidePage() {
  const { quizState, loading: stateLoading } = useQuizState();
  const { questions } = useQuizQuestions();
  const timeRemaining = useTimer(quizState);

  const getTimerClass = () => {
    if (timeRemaining <= 10) return 'slideTimer danger';
    if (timeRemaining <= 20) return 'slideTimer warning';
    return 'slideTimer';
  };

  if (stateLoading) {
    return (
      <main className="slidePage">
        <div className="slideWaiting">
          <div className="slideWaitingTitle">quiz</div>
          <div className="slideWaitingSubtitle">読み込み中...</div>
        </div>
      </main>
    );
  }

  // Waiting screen
  if (!quizState || quizState.status === 'waiting' || quizState.current_question === 0) {
    return (
      <main className="slidePage">
        <div className="slideWaiting">
          <div className="slideWaitingTitle">quiz</div>
          <div className="slideWaitingSubtitle">準備中...</div>
        </div>
      </main>
    );
  }

  // Time up screen
  if (quizState.status === 'timeup') {
    return (
      <main className="slidePage">
        <div className="slideTimeup">
          <div className="slideTimeupTitle">回答そこまで！</div>
        </div>
      </main>
    );
  }

  // Complete screen
  if (quizState.status === 'complete') {
    return (
      <main className="slidePage">
        <div className="slideComplete">
          <div className="slideCompleteTitle">quiz</div>
          <div className="slideCompleteSubtitle">Thank you for much!!</div>
        </div>
      </main>
    );
  }

  // Question screen (active)
  const currentQuestion = questions?.[quizState.current_question];

  if (!currentQuestion) {
    return (
      <main className="slidePage">
        <div className="slideWaiting">
          <div className="slideWaitingTitle">quiz</div>
          <div className="slideWaitingSubtitle">質問データを読み込み中...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="slidePage">
      <div className="slideQuestion">
        <div className="slideQuestionNumber">Question {quizState.current_question}</div>
        <div className="slideQuestionText">{currentQuestion.question}</div>
        <div className={getTimerClass()}>{timeRemaining}</div>
        <div className="slideOptions">
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className="slideOption">
              <span className="slideOptionNumber">{num}</span>
              <span className="slideOptionText">
                {currentQuestion.options[num as 1 | 2 | 3 | 4]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
