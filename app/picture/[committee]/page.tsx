import Link from 'next/link';
import { notFound } from 'next/navigation';
import { committeeNames } from '@/constants/committees';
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
    <main className="routeScreen pictureDetailScreen">
      <Link href="/picture" className="backButton">
        ←
      </Link>
      <div className="detailTitle">{committeeName}</div>
      <div className="videoGrid">
        {[1, 2, 3, 4].map((num) => (
          <button key={num} className="videoItem" type="button">
            画像 {num}
          </button>
        ))}
      </div>
    </main>
  );
}
