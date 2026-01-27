'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useQuiz } from '@/context/QuizContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function QuizQuestionScreen() {
  const { goToScreen } = useApp();
  const {
    quizState,
    currentQuestion,
    timeRemaining,
    loading,
    hasAnsweredCurrent,
    answeredQuestions,
    submitAnswer,
  } = useQuiz();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleAnswerClick = async (answer: number) => {
    if (hasAnsweredCurrent || isSubmitting) return;

    setIsSubmitting(true);
    setSelectedAnswer(answer);

    const result = await submitAnswer(answer);

    if (!result.success) {
      alert(result.error || '回答の送信に失敗しました');
      setSelectedAnswer(null);
    }

    setIsSubmitting(false);
  };

  const getTimerClass = () => {
    if (timeRemaining <= 10) return 'questionTimer danger';
    if (timeRemaining <= 20) return 'questionTimer warning';
    return 'questionTimer';
  };

  // Show loading state
  if (loading) {
    return (
      <Screen id="quiz-question" className="quizQuestionScreen">
        <ScreenLabel label="/quiz" />
        <BackButton to="home" hidden />
        <div className="quizWaiting">
          <div className="quizWaitingMessage">読み込み中...</div>
        </div>
      </Screen>
    );
  }

  // Show waiting state when quiz not started
  if (!quizState || quizState.current_question === 0 || quizState.status === 'waiting') {
    return (
      <Screen id="quiz-question" className="quizQuestionScreen">
        <ScreenLabel label="/quiz" />
        <BackButton to="home" hidden />
        <div className="quizWaiting">
          <div className="quizWaitingMessage">クイズ開始を待っています...</div>
        </div>
      </Screen>
    );
  }

  // Show waiting between questions
  if (!quizState.is_active || quizState.status === 'timeup') {
    return (
      <Screen id="quiz-question" className="quizQuestionScreen">
        <ScreenLabel label="/quiz" />
        <BackButton to="home" hidden />
        <div className="questionTitle">
          quiz
          <br />
          question {quizState.current_question}
        </div>
        <div className={getTimerClass()}>{timeRemaining}</div>
        <div className="quizWaiting">
          <div className="quizWaitingMessage">
            {hasAnsweredCurrent
              ? '回答を送信しました。次の問題を待っています...'
              : '次の問題を待っています...'}
          </div>
        </div>
      </Screen>
    );
  }

  // Show answered state
  if (hasAnsweredCurrent) {
    return (
      <Screen id="quiz-question" className="quizQuestionScreen">
        <ScreenLabel label="/quiz" />
        <BackButton to="home" hidden />
        <div className="questionTitle">
          quiz
          <br />
          question {quizState.current_question}
        </div>
        <div className={getTimerClass()}>{timeRemaining}</div>
        <div className="quizAnswered">
          <div className="quizAnsweredMessage">
            回答を送信しました！
            <br />
            次の問題を待っています...
          </div>
        </div>
      </Screen>
    );
  }

  // Show question with answers
  return (
    <Screen id="quiz-question" className="quizQuestionScreen">
      <ScreenLabel label="/quiz" />
      <BackButton to="home" hidden />
      <div className="questionTitle">
        quiz
        <br />
        question {quizState.current_question}
      </div>
      <div className={getTimerClass()}>{timeRemaining}</div>
      <div className="answerGrid">
        {[1, 2, 3, 4].map((num) => (
          <button
            key={num}
            className={`answerButton ${selectedAnswer === num ? 'selected' : ''}`}
            onClick={() => handleAnswerClick(num)}
            disabled={isSubmitting || hasAnsweredCurrent}
          >
            {num}
          </button>
        ))}
      </div>
    </Screen>
  );
}
