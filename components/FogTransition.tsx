'use client';

import { useApp } from '@/context/AppContext';

export default function FogTransition() {
  const { isTransitioning } = useApp();

  return (
    <div className={`fogTransition ${isTransitioning ? 'animate' : ''}`}>
      <div className="fog fog1"></div>
      <div className="fog fog2"></div>
      <div className="fog fog3"></div>
    </div>
  );
}
