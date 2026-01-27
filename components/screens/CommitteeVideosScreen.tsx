'use client';

import { useApp } from '@/context/AppContext';
import { committeeNames } from '@/constants/committees';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';

export default function CommitteeVideosScreen() {
  const { selectedCommittee, videoSource, backFromVideo } = useApp();

  const committeeName = selectedCommittee ? committeeNames[selectedCommittee] : '';
  const label = videoSource === 'move-detail' ? '/move/OB.OG...' : '/move/message...';

  return (
    <Screen id="committee-videos" className="videosScreen" committeeStyle={selectedCommittee}>
      <ScreenLabel label={label} />
      <BackButton to="move" customAction={backFromVideo} />
      <div className="detailTitle">{committeeName}</div>
      <div className="videoGrid">
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <button key={num} className="videoItem">
            動画 {num}
          </button>
        ))}
      </div>
    </Screen>
  );
}
