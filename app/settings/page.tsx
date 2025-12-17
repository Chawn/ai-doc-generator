'use client';

import { Header } from '@/components/ui/Header';
import { cn } from '@/lib/utils';
import styles from './page.module.css';

export default function SettingsPage() {
  return (
    <>
      <Header />
      <div className={styles.container}>
        <h1 className={styles.title}>Settings</h1>
        <p className={styles.subtitle}>Configure your Auto-Consultant preferences</p>

        <div className={cn('glass-panel', styles.section)}>
          <h2 className={styles.sectionTitle}>API Configuration</h2>
          <p className={styles.sectionDesc}>Configure your AI and ERP integrations</p>

          <div className={styles.formGroup}>
            <label className={styles.label}>OpenAI API Key</label>
            <input
              type="password"
              className="input-field"
              placeholder="sk-..."
              disabled
            />
            <p className={styles.hint}>
              Current mode: <strong className={styles.badge}>Mock Mode</strong> (No API key required for demo)
            </p>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>ERPNext URL</label>
            <input
              type="text"
              className="input-field"
              placeholder="https://your-erpnext.com"
              disabled
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>ERPNext API Key</label>
            <input
              type="password"
              className="input-field"
              placeholder="token ..."
              disabled
            />
          </div>
        </div>

        <div className={cn('glass-panel', styles.section)}>
          <h2 className={styles.sectionTitle}>Document Templates</h2>
          <p className={styles.sectionDesc}>Manage your document templates and preferences</p>

          <div className={styles.templateList}>
            <div className={styles.templateItem}>
              <div>
                <h3>Company Registration</h3>
                <p>Memorandum of Association template</p>
              </div>
              <span className={styles.statusBadge}>Active</span>
            </div>
            <div className={styles.templateItem}>
              <div>
                <h3>Factory License</h3>
                <p>Factory setup and licensing template</p>
              </div>
              <span className={styles.statusBadge}>Active</span>
            </div>
            <div className={styles.templateItem}>
              <div>
                <h3>General Contract</h3>
                <p>Standard service contract template</p>
              </div>
              <span className={styles.statusBadgeInactive}>Coming Soon</span>
            </div>
          </div>
        </div>

        <div className={cn('glass-panel', styles.section)}>
          <h2 className={styles.sectionTitle}>System Information</h2>
          <p className={styles.sectionDesc}>Current system status and version</p>

          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Version</span>
              <span className={styles.infoValue}>1.0.0 (Beta)</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>AI Engine</span>
              <span className={styles.infoValue}>LangGraph + OpenAI</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Database</span>
              <span className={styles.infoValue}>SQLite</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>PDF Engine</span>
              <span className={styles.infoValue}>React-PDF</span>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <button className="btn-primary" disabled style={{ opacity: 0.5 }}>
            Save Changes
          </button>
          <button className={styles.btnSecondary} disabled style={{ opacity: 0.5 }}>
            Reset to Defaults
          </button>
        </div>
      </div>
    </>
  );
}
