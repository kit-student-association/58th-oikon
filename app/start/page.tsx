import Link from 'next/link';
import ScreenLabel from '@/components/ScreenLabel';
import baseStyles from '../route-screen.module.css';
import startStyles from '@/components/screens/StartScreen.module.css';

export default function StartPage() {
  return (
    <main className={`${baseStyles.screen} ${startStyles.startScreen}`}>
      <ScreenLabel label="/start" />
      <div className={startStyles.content}>
        <div className={startStyles.title}>
          第58期学友会
          <br />
          追い出しコンパ
        </div>
        <Link href="/" className={startStyles.clickStart}>
          click start
        </Link>
      </div>
    </main>
  );
}
