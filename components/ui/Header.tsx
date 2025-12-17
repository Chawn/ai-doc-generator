'use client';

import { usePathname } from 'next/navigation';
import { Search, Bell } from 'lucide-react';
import styles from './Header.module.css';

export function Header() {
  const pathname = usePathname();

  const getTitle = () => {
    if (pathname === '/') return 'Dashboard';
    if (pathname === '/documents') return 'My Documents';
    if (pathname === '/documents/new') return 'New Document';
    if (pathname === '/settings') return 'Settings';
    if (pathname.includes('/documents/')) return 'Document Preview';
    return 'Dashboard';
  };

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{getTitle()}</h1>

      <div className={styles.actions}>
        <div className={styles.searchWrapper}>
          <Search size={16} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search documents..."
            className={styles.searchInput}
          />
        </div>

        <button className={styles.iconBtn}>
          <Bell size={20} />
          <span className={styles.badge}>2</span>
        </button>
      </div>
    </header>
  );
}
