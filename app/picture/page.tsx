import Link from 'next/link';
import ScreenLabel from '@/components/ScreenLabel';
import { committees } from '@/constants/committees';
import baseStyles from '../route-screen.module.css';
import pictureStyles from '@/components/screens/PictureScreen.module.css';

export default function PicturePage() {
  return (
    <main className={`${baseStyles.screen} ${pictureStyles.pictureScreen}`}>
      <ScreenLabel label="/picture" />
      <div className={pictureStyles.pictureTitle}>picture</div>
      <div className={pictureStyles.pictureList}>
        {committees.map((committee) => (
          <Link
            key={committee.id}
            href={`/picture/${committee.id}`}
            className={pictureStyles.pictureItem}
          >
            {committee.name}
          </Link>
        ))}
      </div>
    </main>
  );
}
