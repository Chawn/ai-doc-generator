import { Header } from '@/components/ui/Header';
import { Download, Share2, Printer, ChevronLeft, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import styles from './page.module.css';
import { getDocument } from '@/lib/db';
import PDFPreview from '@/components/document/PDFPreview';

// Force dynamic rendering (don't pre-render at build time)
export const dynamic = 'force-dynamic';

export default async function DocumentResultPage({ params }: { params: { id: string } }) {
  // In server component, we can fetch directly
  const doc = getDocument(params.id);

  if (!doc) {
    return (
      <>
        <Header />
        <div className={styles.container} style={{ alignItems: 'center', justifyContent: 'center' }}>
          <div className="glass-panel" style={{ padding: 40, textAlign: 'center' }}>
            <AlertTriangle size={48} color="orange" style={{ marginBottom: 20 }} />
            <h2>Document Not Found</h2>
            <p>The document you requested does not exist or has expired.</p>
            <Link href="/documents/new" className="btn-primary" style={{ marginTop: 20, display: 'inline-block' }}>
              Create New
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.toolbar}>
          <Link href="/documents" className={styles.backLink}>
            <ChevronLeft size={20} /> Back to List
          </Link>
          <div className={styles.toolActions}>
            <button className={styles.iconBtn}>
              <Printer size={18} />
            </button>
            <button className={styles.iconBtn}>
              <Share2 size={18} />
            </button>
          </div>
        </div>

        <div className={cn('glass-panel', styles.previewPanel)}>
          <PDFPreview data={doc.data} type={doc.type} />
        </div>
      </div>
    </>
  );
}
