'use client';

import { useApp } from '@/context/AppContext';
import { committeeNames } from '@/constants/committees';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';
import styles from './PictureDetailScreen.module.css';

export default function PictureDetailScreen() {
  const { selectedCommittee } = useApp();

  const committeeName = selectedCommittee ? committeeNames[selectedCommittee] : '';

  return (
    <Screen id="picture-detail" className={styles.pictureDetailScreen} committeeStyle={selectedCommittee}>
      <ScreenLabel label="/picture..." />
      <BackButton to="picture" />
      <div className={styles.detailTitle}>{committeeName}</div>
      <div className={styles.videoGrid}>
        {[1, 2, 3, 4].map((num) => (
          <button key={num} className={styles.videoItem}>
            動画 {num}
          </button>
        ))}
      </div>
    </Screen>
  );
}
