'use client';

import { Header } from '@/components/ui/Header';
import { cn } from '@/lib/utils';
import { ArrowRight, ArrowLeft, CheckCircle, Loader2, FileText, Factory, FileSignature, Edit3, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import styles from './page.module.css';

interface FormData {
  companyName: string;
  context: string;
  [key: string]: any;
}

export default function NewDocumentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type');

  const [step, setStep] = useState(typeParam ? 2 : 1);
  const [selectedType, setSelectedType] = useState(typeParam || '');
  const [loading, setLoading] = useState(false);
  const [generatedId, setGeneratedId] = useState<string | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    context: '',
  });

  const docTypes = [
    {
      id: 'company-reg',
      title: 'Company Registration',
      description: 'Memorandum of Association, Articles of Incorporation',
      icon: FileText,
      color: 'var(--primary)',
    },
    {
      id: 'factory-setup',
      title: 'Factory License',
      description: 'Factory Act License (Ror.Ngor.4), EIA Report',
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

  const steps = [
    { number: 1, label: 'Select Type' },
    { number: 2, label: 'Input Data' },
    { number: 3, label: 'AI Analysis' },
    { number: 4, label: 'Review & Edit' },
    { number: 5, label: 'Generate' },
  ];

  const getDocTypeInfo = () => docTypes.find(t => t.id === selectedType);

  async function runAIAnalysis(data: FormData) {
    setLoading(true);
    setStep(3);

    try {
      // Simulate AI analysis
      await new Promise(r => setTimeout(r, 2000));

      const response = await fetch('/api/generate-document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: selectedType,
          ...data
        }),
      });

      const result = await response.json();

      if (result.success) {
        setAiSuggestions(result.data);
        setGeneratedId(result.docId);
        setStep(4);
      } else {
        alert('Failed to analyze');
        setStep(2);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred');
      setStep(2);
    } finally {
      setLoading(false);
    }
  }

  const handleNext = () => {
    if (step === 1 && selectedType) {
      setStep(2);
    } else if (step === 2) {
      runAIAnalysis(formData);
    } else if (step === 4) {
      setStep(5);
    }
  };

  const handleBack = () => {
    if (step > 1 && step !== 3) setStep(step - 1);
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={cn('glass-panel', styles.wizard)}>
          {/* Progress Steps */}
          <div className={styles.steps}>
            {steps.map((s, idx) => (
              <div key={s.number} className={styles.stepWrapper}>
                <div className={cn(
                  styles.step,
                  step >= s.number && styles.activeStep,
                  step > s.number && styles.completedStep
                )}>
                  {step > s.number ? <CheckCircle size={16} /> : s.number}
                </div>
                <span className={styles.stepLabel}>{s.label}</span>
                {idx < steps.length - 1 && <div className={styles.stepLine} />}
              </div>
            ))}
          </div>

          <div className={styles.content}>
            {/* Step 1: Select Document Type */}
            {step === 1 && (
              <div className={styles.stepContent}>
                <h2 className={styles.stepTitle}>Select Document Type</h2>
                <p className={styles.stepDesc}>Choose the type of legal document you want to generate</p>

                <div className={styles.typeGrid}>
                  {docTypes.map((type) => (
                    <div
                      key={type.id}
                      className={cn(
                        styles.typeCard,
                        selectedType === type.id && styles.selectedType
                      )}
                      onClick={() => setSelectedType(type.id)}
                    >
                      <div className={styles.typeIcon} style={{ backgroundColor: `${type.color}20` }}>
                        <type.icon size={32} color={type.color} />
                      </div>
                      <h3>{type.title}</h3>
                      <p>{type.description}</p>
                      {selectedType === type.id && (
                        <div className={styles.selectedBadge}>
                          <CheckCircle size={20} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className={styles.actions}>
                  <button
                    className="btn-primary"
                    onClick={handleNext}
                    disabled={!selectedType}
                  >
                    Continue <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Input Data */}
            {step === 2 && (
              <div className={styles.stepContent}>
                <h2 className={styles.stepTitle}>Input Information</h2>
                <p className={styles.stepDesc}>Provide details for your {getDocTypeInfo()?.title}</p>

                <form className={styles.form} onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
                  <div className={styles.formGroup}>
                    <label>Company/Factory Name *</label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="e.g. Acme Soap Factory Co., Ltd."
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Business Description *</label>
                    <textarea
                      className="input-field"
                      rows={4}
                      placeholder="Describe your business activities, objectives, and any specific requirements..."
                      value={formData.context}
                      onChange={(e) => setFormData({ ...formData, context: e.target.value })}
                      required
                    />
                  </div>

                  <div className={styles.actions}>
                    <button type="button" className={styles.btnSecondary} onClick={handleBack}>
                      <ArrowLeft size={18} /> Back
                    </button>
                    <button type="submit" className="btn-primary">
                      Analyze with AI <Sparkles size={18} />
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Step 3: AI Analysis */}
            {step === 3 && (
              <div className={styles.stepContent}>
                <div className={styles.processing}>
                  <Loader2 size={64} className={styles.spinner} />
                  <h3>AI is analyzing your requirements...</h3>
                  <div className={styles.statusList}>
                    <div className={styles.statusItem}>
                      <CheckCircle size={16} className={styles.checkIcon} /> Fetching company data from ERP
                    </div>
                    <div className={styles.statusItem}>
                      <CheckCircle size={16} className={styles.checkIcon} /> Retrieving legal regulations
                    </div>
                    <div className={styles.statusItem}>
                      <Loader2 size={16} className={styles.spinIcon} /> Generating compliant clauses
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review & Edit */}
            {step === 4 && aiSuggestions && (
              <div className={styles.stepContent}>
                <h2 className={styles.stepTitle}>Review AI Suggestions</h2>
                <p className={styles.stepDesc}>Review and modify the generated content before creating the PDF</p>

                <div className={styles.reviewCard}>
                  <div className={styles.reviewHeader}>
                    <Edit3 size={20} />
                    <h3>Document Preview</h3>
                  </div>

                  <div className={styles.reviewContent}>
                    <div className={styles.reviewField}>
                      <label>Document Title</label>
                      <input
                        type="text"
                        className="input-field"
                        value={aiSuggestions.title || ''}
                        onChange={(e) => setAiSuggestions({ ...aiSuggestions, title: e.target.value })}
                      />
                    </div>

                    <div className={styles.reviewField}>
                      <label>Company Name</label>
                      <input
                        type="text"
                        className="input-field"
                        value={aiSuggestions.companyName || aiSuggestions.factoryName || ''}
                        readOnly
                      />
                    </div>

                    <div className={styles.reviewField}>
                      <label>Legal Notes</label>
                      <textarea
                        className="input-field"
                        rows={3}
                        value={aiSuggestions.legalNotes || ''}
                        onChange={(e) => setAiSuggestions({ ...aiSuggestions, legalNotes: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.actions}>
                  <button className={styles.btnSecondary} onClick={() => setStep(2)}>
                    <ArrowLeft size={18} /> Edit Input
                  </button>
                  <button className="btn-primary" onClick={handleNext}>
                    Generate PDF <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Success */}
            {step === 5 && (
              <div className={styles.stepContent}>
                <div className={styles.success}>
                  <div className={styles.successIcon}>
                    <CheckCircle size={64} color="#4CAF50" />
                  </div>
                  <h3>Document Generated Successfully!</h3>
                  <p>Your {getDocTypeInfo()?.title} is ready for review and download.</p>
                  <div className={styles.actions}>
                    <Link href={`/documents/${generatedId}`} className="btn-primary">
                      View Document
                    </Link>
                    <Link href="/" className={styles.btnSecondary} style={{ marginLeft: 12 }}>
                      Back to Dashboard
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
