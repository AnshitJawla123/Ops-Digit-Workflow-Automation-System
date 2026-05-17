'use client';

import React, { useCallback, useState } from 'react';
import { Upload, X, FileText, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { OperationalDocument } from '@/types';
import { addDocument } from '@/lib/storage';

interface FileUploadProps {
  onUploadComplete?: (doc: OperationalDocument) => void;
}

export function FileUpload({ onUploadComplete }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFile = async (file: File) => {
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          return 95;
        }
        return prev + 5;
      });
    }, 100);

    // Create a preview URL
    const fileUrl = URL.createObjectURL(file);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newDoc: OperationalDocument = {
      id: Math.random().toString(36).substring(7),
      fileName: file.name,
      fileType: file.type,
      fileUrl: fileUrl,
      uploadedAt: new Date().toISOString(),
      status: 'pending',
    };

    addDocument(newDoc);
    clearInterval(interval);
    setUploadProgress(100);
    setIsUploading(false);

    if (onUploadComplete) {
      onUploadComplete(newDoc);
    }
  };

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  }, []);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  return (
    <div className="w-full">
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={cn(
          'relative border-2 border-dashed rounded-xl p-12 transition-all duration-200 ease-in-out flex flex-col items-center justify-center text-center',
          isDragging
            ? 'border-blue-500 bg-blue-50 scale-[1.01]'
            : 'border-slate-300 bg-white hover:border-slate-400'
        )}
      >
        <input
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={onFileChange}
          accept="image/*,application/pdf"
          disabled={isUploading}
        />
        
        <div className={cn(
          "p-4 rounded-full mb-4",
          isDragging ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500"
        )}>
          <Upload className="h-8 w-8" />
        </div>

        <h3 className="text-lg font-semibold text-slate-900">
          {isUploading ? 'Uploading document...' : 'Upload operational document'}
        </h3>
        <p className="mt-2 text-sm text-slate-500 max-w-xs mx-auto">
          Drag and drop your handwritten sheets, logs, or PDFs here, or click to browse.
        </p>

        {isUploading && (
          <div className="mt-8 w-full max-w-xs">
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 transition-all duration-300" 
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="mt-2 text-xs font-medium text-slate-600 flex items-center justify-center">
              <Loader2 className="h-3 w-3 animate-spin mr-1.5" />
              Processing {uploadProgress}%
            </p>
          </div>
        )}

        <div className="mt-6 flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center"><FileText className="h-3 w-3 mr-1" /> PDF</span>
          <span className="flex items-center"><FileText className="h-3 w-3 mr-1" /> JPG/PNG</span>
          <span className="flex items-center"><CheckCircle2 className="h-3 w-3 mr-1" /> Max 10MB</span>
        </div>
      </div>
    </div>
  );
}
