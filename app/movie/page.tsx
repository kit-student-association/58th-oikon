import Link from 'next/link';
import ScreenLabel from '@/components/ScreenLabel';
import baseStyles from '../route-screen.module.css';
import moveStyles from '@/components/screens/MoveScreen.module.css';

export default function MoviePage() {
  return (
    <main className={`${baseStyles.screen} ${moveStyles.moveScreen}`}>
      <ScreenLabel label="/movie" />
      <div className={moveStyles.moveTitle}>move</div>
      <div className={moveStyles.moveGrid}>
        <Link className={moveStyles.moveButton} href="/movie/obog">
          OB.OG
        </Link>
        <Link className={moveStyles.moveButton} href="/movie/message">
          message
        </Link>
      </div>
    </main>
  );
}
