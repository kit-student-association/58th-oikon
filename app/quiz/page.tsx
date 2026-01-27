'use client';

import { useState } from 'react';
import { useQuiz } from '@/context/QuizContext';

type QuizScreen = 'start' | 'nickname' | 'question' | 'complete';

export default function QuizPage() {
  const {
    nickname,
    isNicknameLoading,
    quizState,
    timeRemaining,
    loading,
    hasAnsweredCurrent,
    setNickname,
    submitAnswer,
  } = useQuiz();

  const [currentScreen, setCurrentScreen] = useState<QuizScreen>('start');
  const [nicknameInput, setNicknameInput] = useState('');
  const [nicknameError, setNicknameError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleStartClick = () => {
    if (nickname) {
      setCurrentScreen('question');
    } else {
      setCurrentScreen('nickname');
    }
  };

  const handleNicknameSubmit = async () => {
    const trimmed = nicknameInput.trim();
    if (!trimmed) {
      setNicknameError('ニックネームを入力してください');
      return;
    }
    if (trimmed.length > 20) {
      setNicknameError('20文字以内で入力してください');
      return;
    }

    setIsSubmitting(true);
    setNicknameError('');

    const result = await setNickname(trimmed);
    if (result.success) {
      setCurrentScreen('question');
    } else {
      setNicknameError(result.error || 'エラーが発生しました');
    }
    setIsSubmitting(false);
  };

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
    if (timeRemaining <= 10) return 'quizParticipantTimer danger';
    if (timeRemaining <= 20) return 'quizParticipantTimer warning';
    return 'quizParticipantTimer';
  };

  // Start screen
  if (currentScreen === 'start') {
    return (
      <main className="routeScreen quizScreen">
        <div className="quizTitle">quiz</div>
        <div className="quizSubtitle">to be continue</div>
        <div className="quizTime">17:30</div>
        <div className="quizTimeLabel">click start</div>
        <button
          className="startQuizButton"
          type="button"
          onClick={handleStartClick}
          disabled={isNicknameLoading}
        >
          {isNicknameLoading ? '読み込み中...' : 'START'}
        </button>
      </main>
    );
  }

  // Nickname input screen
  if (currentScreen === 'nickname') {
    return (
      <main className="routeScreen quizNicknameScreen">
        <button className="quizBackButton" onClick={() => setCurrentScreen('start')}>
          ←
        </button>
        <div className="quizNicknameTitle">ニックネームを入力</div>
        <div className="nicknameInputContainer">
          <div className="nicknameLabel">あなたのニックネーム</div>
          <input
            type="text"
            className="nicknameInput"
            placeholder="例: たろう"
            maxLength={20}
            value={nicknameInput}
            onChange={(e) => setNicknameInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !isSubmitting && handleNicknameSubmit()}
            disabled={isSubmitting}
          />
          {nicknameError && <div className="nicknameError">{nicknameError}</div>}
          <button
            className="nicknameSubmitButton"
            onClick={handleNicknameSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? '送信中...' : '決定'}
          </button>
        </div>
      </main>
    );
  }

  // Question screen
  if (currentScreen === 'question') {
    // Loading state
    if (loading) {
      return (
        <main className="routeScreen quizQuestionScreen">
          <div className="quizWaiting">
            <div className="quizWaitingMessage">読み込み中...</div>
          </div>
        </main>
      );
    }

    // Waiting for quiz to start
    if (!quizState || quizState.current_question === 0 || quizState.status === 'waiting') {
      return (
        <main className="routeScreen quizQuestionScreen">
          <div className="quizWaiting">
            <div className="quizWaitingMessage">クイズ開始を待っています...</div>
          </div>
        </main>
      );
    }

    // Quiz complete
    if (quizState.status === 'complete') {
      return (
        <main className="routeScreen quizCompleteScreen">
          <div className="endTitle">quiz</div>
          <div className="endMessage">
            Thank you
            <br />
            for much!!
          </div>
        </main>
      );
    }

    // Waiting between questions or after answering
    if (!quizState.is_active || quizState.status === 'timeup' || hasAnsweredCurrent) {
      return (
        <main className="routeScreen quizQuestionScreen">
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
        </main>
      );
    }

    // Active question
    return (
      <main className="routeScreen quizQuestionScreen">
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
      </main>
    );
  }

  return null;
}
