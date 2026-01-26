import Link from 'next/link';
import { committees } from '@/constants/committees';

export default function PicturePage() {
  return (
    <main className="routeScreen pictureScreen">
      <div className="pictureTitle">picture</div>
      <div className="pictureList">
        {committees.map((committee) => (
          <Link
            key={committee.id}
            href={`/picture/${committee.id}`}
            className="pictureItem"
          >
            {committee.name}
          </Link>
        ))}
      </div>
    </main>
  );
}
