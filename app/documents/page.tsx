'use client';

import { Header } from '@/components/ui/Header';
import { FileText, Calendar, Download, Eye } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import styles from './page.module.css';
import { useEffect, useState } from 'react';

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/documents')
      .then(res => res.json())
      .then(data => {
        setDocuments(data.documents || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch documents:', err);
        setLoading(false);
      });
  }, []);

  const getDocTypeName = (type: string) => {
    const types: Record<string, string> = {
      'company-reg': 'Company Registration',
      'factory-setup': 'Factory License',
      'general-contract': 'General Contract',
    };
    return types[type] || type;
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.headerSection}>
          <div>
            <h1 className={styles.title}>My Documents</h1>
            <p className={styles.subtitle}>View and manage all your generated documents</p>
          </div>
          <Link href="/documents/new" className="btn-primary">
            + New Document
          </Link>
        </div>

        {loading ? (
          <div className={cn('glass-panel', styles.emptyState)}>
            <FileText size={64} className={styles.emptyIcon} style={{ animation: 'pulse 2s ease-in-out infinite' }} />
            <h3>Loading documents...</h3>
          </div>
        ) : documents.length === 0 ? (
          <div className={cn('glass-panel', styles.emptyState)}>
            <FileText size={64} className={styles.emptyIcon} />
            <h3>No documents yet</h3>
            <p>Create your first AI-generated document to get started</p>
            <Link href="/documents/new" className="btn-primary" style={{ marginTop: 20 }}>
              Create Document
            </Link>
          </div>
        ) : (
          <div className={styles.grid}>
            {documents.map((doc: any) => (
              <div key={doc.id} className={cn('glass-panel', styles.card)}>
                <div className={styles.cardHeader}>
                  <FileText size={24} className={styles.cardIcon} />
                  <div className={styles.cardBadge}>
                    {getDocTypeName(doc.type)}
                  </div>
                </div>

                <h3 className={styles.cardTitle}>
                  {doc.data?.title || doc.data?.companyName || doc.data?.factoryName || 'Untitled Document'}
                </h3>

                <div className={styles.cardMeta}>
                  <div className={styles.metaItem}>
                    <Calendar size={14} />
                    <span>{new Date(doc.createdAt).toLocaleDateString('th-TH', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}</span>
                  </div>
                </div>

                <div className={styles.cardActions}>
                  <Link href={`/documents/${doc.id}`} className={styles.actionBtn}>
                    <Eye size={16} />
                    View
                  </Link>
                  <button className={styles.actionBtn}>
                    <Download size={16} />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
