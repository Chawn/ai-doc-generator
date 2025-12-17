'use client';

import { Header } from '@/components/ui/Header';
import { FileText, Factory, FileSignature, Clock, Plus } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import styles from './page.module.css';

export default function Dashboard() {
  const docTypes = [
    {
      id: 'company-reg',
      title: 'Company Registration',
      description: 'Memorandum of Association, Form BorOrJor.1',
      icon: FileText,
      color: 'var(--primary)',
    },
    {
      id: 'factory-setup',
      title: 'Factory Setup',
      description: 'Factory License (Ror.Ngor.4), EIA Report',
      icon: Factory,
      color: 'var(--secondary)',
    },
    {
      id: 'general-contract',
      title: 'General Contract',
      description: 'Service Agreement, NDA, Employment Contract',
      icon: FileSignature,
      color: '#FB8C00',
    },
  ];

  return (
    <>
      <Header />
      <div className={styles.container}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Create New Document</h2>
          <div className={styles.grid}>
            {docTypes.map((type) => (
              <Link key={type.id} href={`/documents/new?type=${type.id}`} className={styles.cardLink}>
                <div className={cn('glass-panel', styles.card)}>
                  <div className={styles.iconWrapper} style={{ backgroundColor: `${type.color}20` }}>
                    <type.icon size={28} color={type.color} />
                  </div>
                  <h3 className={styles.cardTitle}>{type.title}</h3>
                  <p className={styles.cardDesc}>{type.description}</p>
                  <span className={styles.cta}>
                    Create <Plus size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Recent AI Activity</h2>
          <div className={cn('glass-panel', styles.table)}>
            <div className={styles.tableHeader}>
              <span>Document Name</span>
              <span>Type</span>
              <span>Date</span>
              <span>Status</span>
            </div>
            <div className={styles.tableRow}>
              <span className={styles.docName}>
                <FileText size={16} /> Acme Soap Factory - MoA
              </span>
              <span>Company Registration</span>
              <span className={styles.date}>Today, 10:42 AM</span>
              <span className={styles.statusSuccess}>Completed</span>
            </div>
            <div className={styles.tableRow}>
              <span className={styles.docName}>
                <Factory size={16} /> Pathum Thani Layout Plan
              </span>
              <span>Factory Setup</span>
              <span className={styles.date}>Yesterday, 4:20 PM</span>
              <span className={styles.statusSuccess}>Completed</span>
            </div>
            <div className={styles.tableRow}>
              <span className={styles.docName}>
                <FileSignature size={16} /> Employee Contract - Somsak
              </span>
              <span>General Contract</span>
              <span className={styles.date}>Dec 12, 2024</span>
              <span className={styles.statusPending}>Drafting</span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
