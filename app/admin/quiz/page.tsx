'use client';

import { useState } from 'react';
import { useQuizState } from '@/hooks/useQuizState';
import { useQuizQuestions } from '@/hooks/useQuizQuestions';
import { useUserResponses } from '@/hooks/useUserResponses';
import { useTimer } from '@/hooks/useTimer';

export default function AdminQuizPage() {
  const { quizState, loading: stateLoading } = useQuizState();
  const { questions } = useQuizQuestions();
  const { responses } = useUserResponses();
  const timeRemaining = useTimer(quizState);
  const [selectedQuestion, setSelectedQuestion] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleStartQuestion = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/quiz/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question_number: selectedQuestion }),
      });
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || 'Failed to start question');
      }
    } catch (error) {
      console.error('Error starting question:', error);
      alert('Error starting question');
    }
    setIsLoading(false);
  };

  const handleStopQuestion = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/quiz/stop', { method: 'POST' });
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || 'Failed to stop question');
      }
    } catch (error) {
      console.error('Error stopping question:', error);
      alert('Error stopping question');
    }
    setIsLoading(false);
  };

  const handleResetQuiz = async () => {
    if (!confirm('クイズをリセットしますか？全ての回答データが削除されます。')) {
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch('/api/quiz/reset', { method: 'POST' });
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || 'Failed to reset quiz');
      }
    } catch (error) {
      console.error('Error resetting quiz:', error);
      alert('Error resetting quiz');
    }
    setIsLoading(false);
  };

  const getTimerClass = () => {
    if (timeRemaining <= 10) return 'adminQuizTimer danger';
    if (timeRemaining <= 20) return 'adminQuizTimer warning';
    return 'adminQuizTimer';
  };

  const getStatusText = () => {
    if (!quizState) return '読み込み中...';
    if (quizState.status === 'waiting') return '待機中';
    if (quizState.status === 'active') return '実施中';
    if (quizState.status === 'timeup') return '終了';
    if (quizState.status === 'complete') return '完了';
    return quizState.status;
  };

  // Prepare response data for table
  const responseList = responses
    ? Object.entries(responses).map(([userId, data]) => ({
        userId: userId,
        ...data,
      }))
    : [];

  if (stateLoading) {
    return (
      <main className="adminQuizPage">
        <h1 className="adminQuizTitle">クイズ管理画面</h1>
        <p>読み込み中...</p>
      </main>
    );
  }

  return (
    <main className="adminQuizPage">
      <h1 className="adminQuizTitle">クイズ管理画面</h1>

      {/* Status Card */}
      <div className="adminQuizStatus">
        <div className="statusItem">
          <span className="statusLabel">現在の質問:</span>
          <span className="statusValue">
            {quizState.current_question === 0
              ? '未開始'
              : `Question ${quizState.current_question}`}
          </span>
        </div>
        <div className="statusItem">
          <span className="statusLabel">状態:</span>
          <span className="statusValue">{getStatusText()}</span>
        </div>
      </div>

      {/* Timer */}
      <div className={getTimerClass()}>{timeRemaining}</div>

      {/* Question Selection */}
      <h3 className="adminQuizSectionTitle">質問を選択</h3>
      <div className="questionControls">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
          <button
            key={num}
            className={`questionBtn ${selectedQuestion === num ? 'active' : ''}`}
            onClick={() => setSelectedQuestion(num)}
          >
            Q{num}
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="adminQuizControls">
        <button
          className="adminQuizButton start"
          onClick={handleStartQuestion}
          disabled={isLoading}
        >
          質問を開始
        </button>
        <button
          className="adminQuizButton stop"
          onClick={handleStopQuestion}
          disabled={isLoading}
        >
          質問を停止
        </button>
        <button
          className="adminQuizButton reset"
          onClick={handleResetQuiz}
          disabled={isLoading}
        >
          クイズをリセット
        </button>
      </div>

      {/* Responses Table */}
      <h3 className="adminQuizSectionTitle">回答一覧 ({responseList.length}件)</h3>
      {responseList.length === 0 ? (
        <p className="noResponses">まだ回答がありません</p>
      ) : (
        <div className="responseTableWrapper">
          <table className="responseTable">
            <thead>
              <tr>
                <th>ニックネーム</th>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <th key={num}>Q{num}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {responseList.map((response) => (
                <tr key={response.userId}>
                  <td>{response.nickname}</td>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <td key={num}>
                      {response.answers?.[num]?.answer ?? '-'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
