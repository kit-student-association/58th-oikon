import Link from 'next/link';
import { notFound } from 'next/navigation';
import ScreenLabel from '@/components/ScreenLabel';
import { committeeNames } from '@/constants/committees';
import baseStyles from '../../route-screen.module.css';
import detailStyles from '@/components/screens/PictureDetailScreen.module.css';
import backStyles from '@/components/BackButton.module.css';
import { CommitteeId } from '@/types';

interface PageProps {
  params: Promise<{ committee: CommitteeId }>;
}

export default async function PictureDetailPage({ params }: PageProps) {
  const { committee: committeeId } = await params;
  const committeeName = committeeNames[committeeId];

  if (!committeeName) {
    notFound();
  }

  return (
    <main className={`${baseStyles.screen} ${detailStyles.pictureDetailScreen}`}>
      <ScreenLabel label={`/picture/${committeeId}`} />
      <Link href="/picture" className={backStyles.backButton}>
        ←
      </Link>
      <div className={detailStyles.detailTitle}>{committeeName}</div>
      <div className={detailStyles.videoGrid}>
        {[1, 2, 3, 4].map((num) => (
          <button key={num} className={detailStyles.videoItem} type="button">
            画像 {num}
          </button>
        ))}
      </div>
    </main>
  );
}
