'use client';

import { ReactNode } from 'react';
import styles from './PhoneContainer.module.css';

interface PhoneContainerProps {
  children: ReactNode;
}

export default function PhoneContainer({ children }: PhoneContainerProps) {
  return <div className={styles.phoneContainer}>{children}</div>;
}
