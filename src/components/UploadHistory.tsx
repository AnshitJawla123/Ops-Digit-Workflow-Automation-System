'use client';

import { Clock, ChevronRight, CheckCircle2, AlertCircle, Loader2, LucideIcon } from 'lucide-react';
import { OperationalDocument, DocumentStatus } from '@/types';
import { cn, formatDate } from '@/lib/utils';

interface UploadHistoryProps {
  documents: OperationalDocument[];
  onSelectDocument: (doc: OperationalDocument) => void;
  selectedId?: string;
}

const statusConfig: Record<DocumentStatus, { icon: LucideIcon, color: string, bg: string, animate?: string }> = {
  pending: { icon: Clock, color: 'text-slate-400', bg: 'bg-slate-100' },
  processing: { icon: Loader2, color: 'text-blue-500', bg: 'bg-blue-50', animate: 'animate-spin' },
  completed: { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50' },
  failed: { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
  reviewed: { icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-100' },
};

export function UploadHistory({ documents, onSelectDocument, selectedId }: UploadHistoryProps) {
  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <div className="p-3 bg-slate-50 rounded-full mb-4">
          <Clock className="h-6 w-6 text-slate-300" />
        </div>
        <h4 className="text-sm font-medium text-slate-900">No upload history</h4>
        <p className="mt-1 text-xs text-slate-500">Your uploaded documents will appear here.</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-100 overflow-hidden">
      {documents.map((doc) => {
        const status = statusConfig[doc.status];
        const Icon = status.icon;
        
        return (
          <button
            key={doc.id}
            onClick={() => onSelectDocument(doc)}
            className={cn(
              "w-full flex items-center gap-4 p-4 text-left transition-colors hover:bg-slate-50 group",
              selectedId === doc.id ? "bg-blue-50/50" : "bg-white"
            )}
          >
            <div className={cn("p-2 rounded-lg flex-shrink-0", status.bg)}>
              <Icon className={cn("h-5 w-5", status.color, status.animate || "")} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <p className={cn(
                  "text-sm font-semibold truncate",
                  selectedId === doc.id ? "text-blue-700" : "text-slate-900"
                )}>
                  {doc.fileName}
                </p>
                <span className="text-[10px] text-slate-400 font-medium">
                  {formatDate(doc.uploadedAt)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={cn(
                  "text-[10px] uppercase tracking-wider font-bold",
                  status.color
                )}>
                  {doc.status}
                </span>
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                <span className="text-[10px] text-slate-500 truncate">
                  {doc.fileType.split('/')[1].toUpperCase()}
                </span>
              </div>
            </div>

            <ChevronRight className={cn(
              "h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5",
              selectedId === doc.id && "text-blue-400 translate-x-0.5"
            )} />
          </button>
        );
      })}
    </div>
  );
}
