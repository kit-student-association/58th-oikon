'use client';

import { useApp } from '@/context/AppContext';
import { committees } from '@/constants/committees';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function MessageScreen() {
  const { goToCommitteeVideo } = useApp();

  return (
    <Screen id="message" className="messageScreen">
      <ScreenLabel label="/move/message" />
      <BackButton to="move" />
      <div className="moveTitle">move</div>
      <div className="detailTitle">message</div>
      <div className="moveGrid">
        {committees.map((committee) => (
          <button
            key={committee.id}
            className="moveButton"
            onClick={() => goToCommitteeVideo(committee.id, 'message')}
          >
            {committee.name}
          </button>
        ))}
      </div>
    </Screen>
  );
}
