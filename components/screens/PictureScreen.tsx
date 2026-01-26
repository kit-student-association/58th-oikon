'use client';

import { useApp } from '@/context/AppContext';
import { committees } from '@/constants/committees';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function PictureScreen() {
  const { goToCommitteePicture } = useApp();

  return (
    <Screen id="picture" className="pictureScreen">
      <ScreenLabel label="/picture" />
      <BackButton to="home" />
      <div className="pictureTitle">picture</div>
      <div className="pictureList">
        {committees.map((committee) => (
          <button
            key={committee.id}
            className="pictureItem"
            onClick={() => goToCommitteePicture(committee.id)}
          >
            {committee.name}
          </button>
        ))}
      </div>
    </Screen>
  );
}
