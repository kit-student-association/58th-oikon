'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
      <header className="header">
        <div className="brand">第58期 追い出しコンパ</div>
        <nav className="desktopNav">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`navLink ${pathname === item.href ? 'navLinkActive' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className={`hamburger ${isOpen ? 'hamburgerOpen' : ''}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label="メニューを開閉"
        >
          <span className="materialIcon">
            {isOpen ? 'close' : 'menu'}
          </span>
        </button>
      </header>
      <div
        className={`mobileOverlay ${isOpen ? 'show' : ''}`}
        onClick={() => setIsOpen(false)}
      />
      <nav
        id="mobile-menu"
        className={`mobileMenu ${isOpen ? 'show' : ''}`}
        aria-hidden={!isOpen}
      >
        {menuItems.map((item) => (
          <Link key={item.href} href={item.href} className="mobileLink">
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
