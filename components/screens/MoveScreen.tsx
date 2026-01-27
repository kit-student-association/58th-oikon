'use client';

import { useApp } from '@/context/AppContext';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function MoveScreen() {
  const { goToScreen } = useApp();

  return (
    <Screen id="move" className="moveScreen">
      <ScreenLabel label="/move" />
      <BackButton to="home" />
      <div className="moveTitle">move</div>
      <div className="moveGrid">
        <button className="moveButton" onClick={() => goToScreen('move-detail')}>
          OB.OG
        </button>
        <button className="moveButton" onClick={() => goToScreen('message')}>
          message
        </button>
      </div>
    </Screen>
  );
}
