'use client';

import { useApp } from '@/context/AppContext';
import styles from './FogTransition.module.css';

export default function FogTransition() {
  const { isTransitioning } = useApp();

  return (
    <div className={`${styles.fogTransition} ${isTransitioning ? styles.animate : ''}`}>
      <div className={`${styles.fog} ${styles.fog1}`}></div>
      <div className={`${styles.fog} ${styles.fog2}`}></div>
      <div className={`${styles.fog} ${styles.fog3}`}></div>
    </div>
  );
}
