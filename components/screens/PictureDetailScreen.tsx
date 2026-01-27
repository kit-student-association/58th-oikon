'use client';

import { useApp } from '@/context/AppContext';
import { committeeNames } from '@/constants/committees';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function photoDetailScreen() {
  const { selectedCommittee } = useApp();

  const committeeName = selectedCommittee ? committeeNames[selectedCommittee] : '';

  return (
    <Screen id="photo-detail" className="photoDetailScreen" committeeStyle={selectedCommittee}>
      <ScreenLabel label="/photo..." />
      <BackButton to="photo" />
      <div className="detailTitle">{committeeName}</div>
      <div className="videoGrid">
        {[1, 2, 3, 4].map((num) => (
          <button key={num} className="videoItem">
            動画 {num}
          </button>
        ))}
      </div>
    </Screen>
  );
}
