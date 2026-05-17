'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { FileUpload } from '@/components/FileUpload';
import { UploadHistory } from '@/components/UploadHistory';
import { DocumentPreview } from '@/components/DocumentPreview';
import { ExtractionResults } from '@/components/ExtractionResults';
import { ReviewForm } from '@/components/ReviewForm';
import { OperationalDocument } from '@/types';
import { getDocuments, updateDocument } from '@/lib/storage';
import { extractDataFromDocument } from '@/lib/extraction';
import { cn } from '@/lib/utils';
import { FileUp, Clock, FileText, BrainCircuit, Loader2, CheckCircle2, Edit3 } from 'lucide-react';

export default function UploadPage() {
  const [documents, setDocuments] = useState<OperationalDocument[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<OperationalDocument | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [viewMode, setViewMode] = useState<'view' | 'edit'>('view');

  useEffect(() => {
    setDocuments(getDocuments());
  }, []);

  const handleUploadComplete = async (doc: OperationalDocument) => {
    setDocuments((prev) => [doc, ...prev]);
    setSelectedDoc(doc);
    setViewMode('view');
    
    // Start AI Extraction
    setIsExtracting(true);
    try {
      // Update status to processing
      const processingDoc = { ...doc, status: 'processing' as const };
      updateDocument(processingDoc);
      setDocuments(getDocuments());
      setSelectedDoc(processingDoc);

      const { data, confidence } = await extractDataFromDocument(doc);
      
      const completedDoc: OperationalDocument = {
        ...doc,
        status: 'completed' as const,
        extractedData: data,
        confidenceScores: confidence,
      };
      
      updateDocument(completedDoc);
      setDocuments(getDocuments());
      setSelectedDoc(completedDoc);
    } catch (error) {
      console.error('Extraction failed:', error);
      const failedDoc = { ...doc, status: 'failed' as const };
      updateDocument(failedDoc);
      setDocuments(getDocuments());
      setSelectedDoc(failedDoc);
    } finally {
      setIsExtracting(false);
    }
  };

  const handleSaveReview = (updatedDoc: OperationalDocument) => {
    updateDocument(updatedDoc);
    setDocuments(getDocuments());
    setSelectedDoc(updatedDoc);
    setViewMode('view');
  };

  const handleSelectDocument = (doc: OperationalDocument) => {
    setSelectedDoc(doc);
    setViewMode('view');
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

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <section className="lg:col-span-1 flex flex-col h-[700px]">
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
                    onSelectDocument={handleSelectDocument}
                    selectedId={selectedDoc?.id}
                  />
                </div>
              </section>

              <section className="lg:col-span-2 flex flex-col h-[700px]">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-slate-400" />
                    <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Document View</h2>
                  </div>
                  {selectedDoc && selectedDoc.status !== 'processing' && (
                    <div className="flex bg-slate-100 p-1 rounded-lg">
                      <button 
                        onClick={() => setViewMode('view')}
                        className={cn(
                          "px-3 py-1 text-[10px] font-bold rounded-md transition-all",
                          viewMode === 'view' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                        )}
                      >
                        VIEW
                      </button>
                      <button 
                        onClick={() => setViewMode('edit')}
                        className={cn(
                          "px-3 py-1 text-[10px] font-bold rounded-md transition-all",
                          viewMode === 'edit' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                        )}
                      >
                        EDIT
                      </button>
                    </div>
                  )}
                </div>
                {selectedDoc ? (
                  viewMode === 'view' ? (
                    <DocumentPreview 
                      document={selectedDoc} 
                      onClose={() => setSelectedDoc(null)}
                    />
                  ) : (
                    <div className="flex-1 bg-white rounded-xl border border-slate-200 p-8 shadow-sm overflow-auto">
                      <div className="mb-6 pb-6 border-b border-slate-100 flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">Manual Review</h3>
                          <p className="text-xs text-slate-500">Correct any extraction errors and validate business rules.</p>
                        </div>
                        <Edit3 className="h-6 w-6 text-blue-500 opacity-20" />
                      </div>
                      <ReviewForm document={selectedDoc} onSave={handleSaveReview} />
                    </div>
                  )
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

              <section className="lg:col-span-1 flex flex-col h-[700px]">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BrainCircuit className="h-4 w-4 text-slate-400" />
                    <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">AI Extraction</h2>
                  </div>
                  {selectedDoc?.status === 'reviewed' && (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="h-3 w-3" />
                      REVIEWED
                    </div>
                  )}
                </div>
                <div className="flex-1 bg-white rounded-xl border border-slate-200 p-6 shadow-sm overflow-auto">
                  {selectedDoc?.status === 'processing' ? (
                    <div className="h-full flex flex-col items-center justify-center text-center">
                      <Loader2 className="h-8 w-8 text-blue-600 animate-spin mb-4" />
                      <h3 className="text-sm font-bold text-slate-900">Extracting Data...</h3>
                      <p className="mt-1 text-xs text-slate-500">Our AI is analyzing the document for operational details.</p>
                    </div>
                  ) : selectedDoc?.extractedData && selectedDoc?.confidenceScores ? (
                    <ExtractionResults 
                      data={selectedDoc.extractedData} 
                      confidence={selectedDoc.confidenceScores} 
                    />
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center text-slate-400">
                      <BrainCircuit className="h-12 w-12 opacity-20 mb-4" />
                      <p className="text-xs">Extraction results will appear here after processing.</p>
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
