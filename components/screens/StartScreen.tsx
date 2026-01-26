'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';

export default function StartScreen() {
  const { goToScreen } = useApp();

  return (
    <Screen id="start" className="startScreen">
      <ScreenLabel label="/start" />
      <div className="content">
        <div className="title">
          第58期学友会
          <br />
          追い出しコンパ
        </div>
        <div className="clickStart" onClick={() => goToScreen('home')}>
          click start
        </div>
      </div>
    </Screen>
  );
}
