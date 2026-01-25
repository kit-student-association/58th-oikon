import Link from 'next/link';
import ScreenLabel from '@/components/ScreenLabel';
import baseStyles from '../../route-screen.module.css';
import videoStyles from '@/components/screens/CommitteeVideosScreen.module.css';
import backStyles from '@/components/BackButton.module.css';

export default function MovieMessagePage() {
  return (
    <main className={`${baseStyles.screen} ${videoStyles.videosScreen}`}>
      <ScreenLabel label="/movie/message" />
      <Link href="/movie" className={backStyles.backButton}>
        ←
      </Link>
      <div className={videoStyles.detailTitle}>message</div>
      <div className={videoStyles.videoGrid}>
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <button key={num} className={videoStyles.videoItem} type="button">
            動画 {num}
          </button>
        ))}
      </div>
    </main>
  );
}
