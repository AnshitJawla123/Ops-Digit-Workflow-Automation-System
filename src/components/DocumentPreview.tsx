'use client';

import React from 'react';
import { FileText, Eye, Download, X } from 'lucide-react';
import { OperationalDocument } from '@/types';
import { cn } from '@/lib/utils';

interface DocumentPreviewProps {
  document: OperationalDocument;
  onClose?: () => void;
  className?: string;
}

export function DocumentPreview({ document, onClose, className }: DocumentPreviewProps) {
  const isPdf = document.fileType === 'application/pdf';

  return (
    <div className={cn("bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col h-full", className)}>
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50">
        <div className="flex items-center gap-2 overflow-hidden">
          <FileText className="h-5 w-5 text-blue-600 flex-shrink-0" />
          <h3 className="text-sm font-semibold text-slate-900 truncate">
            {document.fileName}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded-md transition-colors">
            <Download className="h-4 w-4" />
          </button>
          {onClose && (
            <button 
              onClick={onClose}
              className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      
      <div className="flex-1 bg-slate-800 flex items-center justify-center p-4 relative min-h-[400px]">
        {isPdf ? (
          <div className="text-white flex flex-col items-center gap-4">
            <FileText className="h-16 w-16 opacity-50" />
            <p className="text-sm">PDF Preview not available in this prototype</p>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Eye className="h-4 w-4" />
              View Full PDF
            </button>
          </div>
        ) : (
          <img 
            src={document.fileUrl} 
            alt={document.fileName}
            className="max-w-full max-h-full object-contain shadow-2xl rounded-sm"
          />
        )}
      </div>

      <div className="px-4 py-3 border-t border-slate-200 bg-white text-xs text-slate-500 flex justify-between items-center">
        <span>Uploaded on {new Date(document.uploadedAt).toLocaleDateString()}</span>
        <span className="capitalize px-2 py-0.5 rounded-full bg-slate-100 font-medium">
          {document.status}
        </span>
      </div>
    </div>
  );
}
