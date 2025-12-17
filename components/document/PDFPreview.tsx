'use client';

import React from 'react';
import { CompanyRegistrationTemplate } from '@/lib/pdf/templates/CompanyRegistrationTemplate';
import { FactoryLicenseTemplate } from '@/lib/pdf/templates/FactoryLicenseTemplate';
import { Loader2 } from 'lucide-react';

const PDFViewer = React.lazy(() =>
  import('@react-pdf/renderer').then(module => ({
    default: module.PDFViewer
  }))
);

export default function PDFPreview({ data, type }: { data: any; type?: string }) {
  const Template = type === 'factory-setup' ? FactoryLicenseTemplate : CompanyRegistrationTemplate;

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <React.Suspense fallback={
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <Loader2 size={48} style={{ animation: 'spin 1s linear infinite' }} />
        </div>
      }>
        <PDFViewer style={{ width: '100%', height: '100%', border: 'none' }}>
          <Template data={data} />
        </PDFViewer>
      </React.Suspense>
    </div>
  );
}
