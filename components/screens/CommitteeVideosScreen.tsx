'use client';

import { useApp } from '@/context/AppContext';
import { committeeNames } from '@/constants/committees';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';
import styles from './CommitteeVideosScreen.module.css';

export default function CommitteeVideosScreen() {
  const { selectedCommittee, videoSource, backFromVideo } = useApp();

  const committeeName = selectedCommittee ? committeeNames[selectedCommittee] : '';
  const label = videoSource === 'move-detail' ? '/move/OB.OG...' : '/move/message...';

  return (
    <Screen id="committee-videos" className={styles.videosScreen} committeeStyle={selectedCommittee}>
      <ScreenLabel label={label} />
      <BackButton to="move" customAction={backFromVideo} />
      <div className={styles.detailTitle}>{committeeName}</div>
      <div className={styles.videoGrid}>
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <button key={num} className={styles.videoItem}>
            動画 {num}
          </button>
        ))}
      </div>
    </Screen>
  );
}
