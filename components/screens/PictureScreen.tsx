'use client';

import { useApp } from '@/context/AppContext';
import { committees } from '@/constants/committees';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function photoScreen() {
  const { goToCommitteephoto } = useApp();

  return (
    <Screen id="photo" className="photoScreen">
      <ScreenLabel label="/photo" />
      <BackButton to="home" />
      <div className="photoTitle">photo</div>
      <div className="photoList">
        {committees.map((committee) => (
          <button
            key={committee.id}
            className="photoItem"
            onClick={() => goToCommitteephoto(committee.id)}
          >
            {committee.name}
          </button>
        ))}
      </div>
    </Screen>
  );
}
