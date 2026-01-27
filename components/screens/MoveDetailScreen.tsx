'use client';

import { useApp } from '@/context/AppContext';
import { committees } from '@/constants/committees';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function MoveDetailScreen() {
  const { goToCommitteeVideo } = useApp();

  return (
    <Screen id="move-detail" className="moveDetailScreen">
      <ScreenLabel label="/move/OB.OG" />
      <BackButton to="move" />
      <div className="moveTitle">move</div>
      <div className="detailTitle">OB.OG</div>
      <div className="moveGrid">
        {committees.map((committee) => (
          <button
            key={committee.id}
            className="moveButton"
            onClick={() => goToCommitteeVideo(committee.id, 'move-detail')}
          >
            {committee.name}
          </button>
        ))}
      </div>
    </Screen>
  );
}
