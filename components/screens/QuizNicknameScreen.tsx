'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useQuiz } from '@/context/QuizContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function QuizNicknameScreen() {
  const { goToScreen } = useApp();
  const { setNickname } = useQuiz();
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    const trimmedValue = inputValue.trim();

    if (!trimmedValue) {
      setError('ニックネームを入力してください');
      return;
    }

    if (trimmedValue.length > 20) {
      setError('ニックネームは20文字以内で入力してください');
      return;
    }

    setIsSubmitting(true);
    setError('');

    const result = await setNickname(trimmedValue);

    if (result.success) {
      goToScreen('quiz-question');
    } else {
      setError(result.error || 'エラーが発生しました');
    }

    setIsSubmitting(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isSubmitting) {
      handleSubmit();
    }
  };

  return (
    <Screen id="quiz-nickname" className="quizNicknameScreen">
      <ScreenLabel label="/quiz/nickname" />
      <BackButton to="quiz" />
      <div className="quizNicknameTitle">ニックネームを入力</div>
      <div className="nicknameInputContainer">
        <div className="nicknameLabel">あなたのニックネーム</div>
        <input
          type="text"
          className="nicknameInput"
          placeholder="例: たろう"
          maxLength={20}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isSubmitting}
        />
        {error && <div className="nicknameError">{error}</div>}
        <button
          className="nicknameSubmitButton"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? '送信中...' : '決定'}
        </button>
      </div>
    </Screen>
  );
}
