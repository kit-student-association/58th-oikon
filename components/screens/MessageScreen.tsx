'use client';

import { useApp } from '@/context/AppContext';
import { committees } from '@/constants/committees';
import Screen from '../Screen';
import ScreenLabel from '../ScreenLabel';
import BackButton from '../BackButton';
import styles from './MessageScreen.module.css';

export default function MessageScreen() {
  const { goToCommitteeVideo } = useApp();

  return (
    <Screen id="message" className={styles.messageScreen}>
      <ScreenLabel label="/move/message" />
      <BackButton to="move" />
      <div className={styles.moveTitle}>move</div>
      <div className={styles.detailTitle}>message</div>
      <div className={styles.moveGrid}>
        {committees.map((committee) => (
          <button
            key={committee.id}
            className={styles.moveButton}
            onClick={() => goToCommitteeVideo(committee.id, 'message')}
          >
            {committee.name}
          </button>
        ))}
      </div>
    </Screen>
  );
}
