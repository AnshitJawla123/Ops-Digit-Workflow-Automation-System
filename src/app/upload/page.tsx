'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { FileUpload } from '@/components/FileUpload';
import { UploadHistory } from '@/components/UploadHistory';
import { DocumentPreview } from '@/components/DocumentPreview';
import { OperationalDocument } from '@/types';
import { getDocuments } from '@/lib/storage';
import { FileUp, Clock, FileText } from 'lucide-react';

export default function UploadPage() {
  const [documents, setDocuments] = useState<OperationalDocument[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<OperationalDocument | null>(null);

  useEffect(() => {
    setDocuments(getDocuments());
  }, []);

  const handleUploadComplete = (doc: OperationalDocument) => {
    setDocuments((prev) => [doc, ...prev]);
    setSelectedDoc(doc);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50">
        <header className="h-16 flex items-center justify-between px-8 bg-white border-b border-slate-200 flex-shrink-0">
          <div className="flex items-center gap-2">
            <FileUp className="h-5 w-5 text-slate-400" />
            <h1 className="text-lg font-bold text-slate-900">Document Upload</h1>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            <section>
              <div className="mb-4">
                <h2 className="text-xl font-bold text-slate-900">Upload New</h2>
                <p className="text-sm text-slate-500">Add operational logs or handwritten sheets for processing.</p>
              </div>
              <FileUpload onUploadComplete={handleUploadComplete} />
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <section className="lg:col-span-1 flex flex-col h-[600px]">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Recent Activity</h2>
                  </div>
                  <span className="text-[10px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full font-bold">
                    {documents.length} TOTAL
                  </span>
                </div>
                <div className="flex-1 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                  <UploadHistory 
                    documents={documents} 
                    onSelectDocument={setSelectedDoc}
                    selectedId={selectedDoc?.id}
                  />
                </div>
              </section>

              <section className="lg:col-span-2 flex flex-col h-[600px]">
                <div className="mb-4 flex items-center gap-2">
                  <FileText className="h-4 w-4 text-slate-400" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Preview</h2>
                </div>
                {selectedDoc ? (
                  <DocumentPreview 
                    document={selectedDoc} 
                    onClose={() => setSelectedDoc(null)}
                  />
                ) : (
                  <div className="flex-1 bg-white rounded-xl border border-slate-200 border-dashed flex flex-col items-center justify-center text-center p-12">
                    <div className="p-4 bg-slate-50 rounded-full mb-4">
                      <FileText className="h-8 w-8 text-slate-200" />
                    </div>
                    <h3 className="text-sm font-medium text-slate-900">No document selected</h3>
                    <p className="mt-1 text-xs text-slate-500">Select a document from the history to preview it here.</p>
                  </div>
                )}
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
