'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './HeaderNav.module.css';

const menuItems = [
  { label: 'Home', href: '/' },
  { label: 'Picture', href: '/picture' },
  { label: 'Movie', href: '/movie' },
  { label: '管理者用', href: '/admin' },
];

export default function HeaderNav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.brand}>第58期学友会</div>
        <nav className={styles.desktopNav}>
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navLink} ${pathname === item.href ? styles.active : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className={`${styles.hamburger} ${isOpen ? styles.hamburgerOpen : ''}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label="メニューを開閉"
        >
          <span className={styles.materialIcon}>
            {isOpen ? 'close' : 'menu'}
          </span>
        </button>
      </header>
      <div
        className={`${styles.mobileOverlay} ${isOpen ? styles.show : ''}`}
        onClick={() => setIsOpen(false)}
      />
      <nav
        id="mobile-menu"
        className={`${styles.mobileMenu} ${isOpen ? styles.show : ''}`}
        aria-hidden={!isOpen}
      >
        {menuItems.map((item) => (
          <Link key={item.href} href={item.href} className={styles.mobileLink}>
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
