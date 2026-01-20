'use client';

import { useApp } from '@/context/AppContext';
import { committees } from '@/constants/committees';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';
import styles from './PictureScreen.module.css';

export default function PictureScreen() {
  const { goToCommitteePicture } = useApp();

  return (
    <Screen id="picture" className={styles.pictureScreen}>
      <ScreenLabel label="/picture" />
      <BackButton to="home" />
      <div className={styles.pictureTitle}>picture</div>
      <div className={styles.pictureList}>
        {committees.map((committee) => (
          <button
            key={committee.id}
            className={styles.pictureItem}
            onClick={() => goToCommitteePicture(committee.id)}
          >
            {committee.name}
          </button>
        ))}
      </div>
    </Screen>
  );
}
