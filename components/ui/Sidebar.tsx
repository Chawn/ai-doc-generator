'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, Settings, PlusCircle, Hexagon, Menu, X, Database } from 'lucide-react';
import { useState } from 'react';
import styles from './Sidebar.module.css';

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button className={styles.menuToggle} onClick={toggleMenu}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Backdrop for mobile */}
      <div
        className={`${styles.backdrop} ${isOpen ? styles.active : ''}`}
        onClick={closeMenu}
      />

      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <Hexagon size={24} color="white" fill="white" style={{ margin: '4px' }} />
          </div>
          <span className={styles.logoText}>ConsultAI</span>
        </div>

        <nav className={styles.nav}>
          <Link
            href="/"
            className={`${styles.navItem} ${pathname === '/' ? styles.active : ''}`}
            onClick={closeMenu}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link
            href="/documents"
            className={`${styles.navItem} ${pathname === '/documents' ? styles.active : ''}`}
            onClick={closeMenu}
          >
            <FileText size={20} />
            My Documents
          </Link>
          <Link
            href="/documents/new"
            className={`${styles.navItem} ${pathname === '/documents/new' ? styles.active : ''}`}
            onClick={closeMenu}
          >
            <PlusCircle size={20} />
            New Document
          </Link>
          <Link
            href="/rag-data"
            className={`${styles.navItem} ${pathname === '/rag-data' ? styles.active : ''}`}
            onClick={closeMenu}
          >
            <Database size={20} />
            RAG Data
          </Link>
          <Link
            href="/settings"
            className={`${styles.navItem} ${pathname === '/settings' ? styles.active : ''}`}
            onClick={closeMenu}
          >
            <Settings size={20} />
            Settings
          </Link>
        </nav>

        <div className={styles.footer}>
          <div className={styles.userCard}>
            <div className={styles.avatar}>JD</div>
            <div className={styles.userInfo}>
              <p className={styles.userName}>John Doe</p>
              <p className={styles.userRole}>Legal Consultant</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
