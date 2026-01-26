'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';

export default function HomeScreen() {
  const { goToScreen, quizCompleted } = useApp();

  return (
    <Screen id="home" className="homeScreen">
      <ScreenLabel label="/home" />
      <div className="menuTitle">menu</div>
      <div className="menuGrid">
        <button
          className={`menuButton ${quizCompleted ? 'disabled' : ''}`}
          onClick={() => goToScreen('quiz')}
          disabled={quizCompleted}
        >
          quiz
        </button>
        <button className="menuButton" onClick={() => goToScreen('flow')}>
          flow
        </button>
        <button className="menuButton" onClick={() => goToScreen('picture')}>
          picture
        </button>
        <button className="menuButton" onClick={() => goToScreen('move')}>
          move
        </button>
      </div>
    </Screen>
  );
}
