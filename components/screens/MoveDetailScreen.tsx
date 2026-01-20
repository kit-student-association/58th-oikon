'use client';

import { useApp } from '@/context/AppContext';
import { committees } from '@/constants/committees';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';
import styles from './MoveDetailScreen.module.css';

export default function MoveDetailScreen() {
  const { goToCommitteeVideo } = useApp();

  return (
    <Screen id="move-detail" className={styles.moveDetailScreen}>
      <ScreenLabel label="/move/OB.OG" />
      <BackButton to="move" />
      <div className={styles.moveTitle}>move</div>
      <div className={styles.detailTitle}>OB.OG</div>
      <div className={styles.moveGrid}>
        {committees.map((committee) => (
          <button
            key={committee.id}
            className={styles.moveButton}
            onClick={() => goToCommitteeVideo(committee.id, 'move-detail')}
          >
            {committee.name}
          </button>
        ))}
      </div>
    </Screen>
  );
}
