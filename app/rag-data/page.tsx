'use client';

import { Header } from '@/components/ui/Header';
import { cn } from '@/lib/utils';
import { Upload, Search, FileText, Trash2, Download, Calendar, FileCheck, Database } from 'lucide-react';
import { useState } from 'react';
import styles from './page.module.css';

interface Document {
  id: string;
  filename: string;
  category: string;
  uploadDate: Date;
  size: number;
  status: 'processed' | 'processing' | 'error';
}

export default function RAGDataPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: '1',
      filename: 'Civil and Commercial Code - Section 1012.pdf',
      category: 'Company Law',
      uploadDate: new Date('2024-12-15'),
      size: 2400000,
      status: 'processed',
    },
    {
      id: '2',
      filename: 'Factory Act B.E. 2535.pdf',
      category: 'Industrial Law',
      uploadDate: new Date('2024-12-10'),
      size: 1800000,
      status: 'processed',
    },
    {
      id: '3',
      filename: 'Labor Protection Act.pdf',
      category: 'Labor Law',
      uploadDate: new Date('2024-12-08'),
      size: 3200000,
      status: 'processed',
    },
  ]);

  const categories = ['all', 'Company Law', 'Industrial Law', 'Labor Law', 'Tax Law', 'Other'];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    // Mock upload - in real app, send to backend
    Array.from(files).forEach((file) => {
      const newDoc: Document = {
        id: Math.random().toString(36).substr(2, 9),
        filename: file.name,
        category: 'Other',
        uploadDate: new Date(),
        size: file.size,
        status: 'processing',
      };
      setDocuments(prev => [newDoc, ...prev]);

      // Simulate processing
      setTimeout(() => {
        setDocuments(prev =>
          prev.map(d => d.id === newDoc.id ? { ...d, status: 'processed' as const } : d)
        );
      }, 2000);
    });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this document?')) {
      setDocuments(prev => prev.filter(d => d.id !== id));
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const filteredDocs = documents.filter(doc => {
    const matchesSearch = doc.filename.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Header />
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.title}>RAG Knowledge Base</h1>
            <p className={styles.subtitle}>Manage legal documents and regulations for AI-powered analysis</p>
          </div>

          <label className="btn-primary" style={{ cursor: 'pointer' }}>
            <Upload size={18} />
            Upload PDF
            <input
              type="file"
              accept=".pdf"
              multiple
              style={{ display: 'none' }}
              onChange={handleFileUpload}
            />
          </label>
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          <div className={cn('glass-panel', styles.statCard)}>
            <FileText size={24} className={styles.statIcon} />
            <div>
              <div className={styles.statValue}>{documents.length}</div>
              <div className={styles.statLabel}>Total Documents</div>
            </div>
          </div>
          <div className={cn('glass-panel', styles.statCard)}>
            <FileCheck size={24} className={styles.statIcon} />
            <div>
              <div className={styles.statValue}>
                {documents.filter(d => d.status === 'processed').length}
              </div>
              <div className={styles.statLabel}>Processed</div>
            </div>
          </div>
          <div className={cn('glass-panel', styles.statCard)}>
            <Database size={24} className={styles.statIcon} />
            <div>
              <div className={styles.statValue}>
                {formatFileSize(documents.reduce((acc, d) => acc + d.size, 0))}
              </div>
              <div className={styles.statLabel}>Total Size</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className={cn('glass-panel', styles.filters)}>
          <div className={styles.searchWrapper}>
            <Search size={16} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search documents..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className={styles.categoryFilter}>
            <label>Category:</label>
            <select
              className={styles.select}
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Documents Table */}
        <div className={cn('glass-panel', styles.table)}>
          <div className={styles.tableHeader}>
            <span>Document Name</span>
            <span>Category</span>
            <span>Upload Date</span>
            <span>Size</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {filteredDocs.length === 0 ? (
            <div className={styles.emptyState}>
              <FileText size={48} className={styles.emptyIcon} />
              <p>No documents found</p>
            </div>
          ) : (
            filteredDocs.map((doc) => (
              <div key={doc.id} className={styles.tableRow}>
                <div className={styles.docName}>
                  <FileText size={16} />
                  {doc.filename}
                </div>
                <span className={styles.category}>
                  <span className={styles.categoryBadge}>{doc.category}</span>
                </span>
                <span className={styles.date}>
                  <Calendar size={14} />
                  {doc.uploadDate.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
                <span>{formatFileSize(doc.size)}</span>
                <span>
                  <span className={cn(
                    styles.statusBadge,
                    doc.status === 'processed' && styles.statusProcessed,
                    doc.status === 'processing' && styles.statusProcessing,
                    doc.status === 'error' && styles.statusError
                  )}>
                    {doc.status === 'processed' && '✓ Processed'}
                    {doc.status === 'processing' && '⟳ Processing'}
                    {doc.status === 'error' && '✕ Error'}
                  </span>
                </span>
                <div className={styles.actions}>
                  <button className={styles.actionBtn} title="Download">
                    <Download size={16} />
                  </button>
                  <button
                    className={cn(styles.actionBtn, styles.deleteBtn)}
                    onClick={() => handleDelete(doc.id)}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
