import ScreenLabel from '@/components/ScreenLabel';
import baseStyles from '../route-screen.module.css';
import styles from './page.module.css';

export default function AdminPage() {
  return (
    <main className={baseStyles.screen}>
      <ScreenLabel label="/admin" />
      <section className={styles.adminContent}>
        <h1 className={styles.adminTitle}>管理者用</h1>
        <p className={styles.adminBody}>管理者向けのページです。</p>
      </section>
    </main>
  );
}
