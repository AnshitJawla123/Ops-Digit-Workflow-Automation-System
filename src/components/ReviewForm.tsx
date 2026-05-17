'use client';

import React, { useState, useEffect } from 'react';
import { Save, AlertCircle, CheckCircle2, RefreshCcw } from 'lucide-react';
import { OperationalDocument, ExtractedData, ValidationIssue } from '@/types';
import { validateOperationalData } from '@/lib/validation';
import { cn } from '@/lib/utils';

interface ReviewFormProps {
  document: OperationalDocument;
  onSave: (updatedDoc: OperationalDocument) => void;
}

export function ReviewForm({ document, onSave }: ReviewFormProps) {
  const [formData, setFormData] = useState<ExtractedData>(document.extractedData || {});
  const [issues, setIssues] = useState<ValidationIssue[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (document.extractedData) {
      setFormData(document.extractedData);
      setIssues(validateOperationalData(document.extractedData));
    }
  }, [document]);

  const handleChange = (field: keyof ExtractedData, value: string | number) => {
    const updatedData = { ...formData, [field]: value };
    setFormData(updatedData);
    setIssues(validateOperationalData(updatedData));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    const updatedDoc: OperationalDocument = {
      ...document,
      extractedData: formData,
      status: 'reviewed',
      reviewedAt: new Date().toISOString(),
      validationIssues: issues,
    };
    
    onSave(updatedDoc);
    setIsSaving(false);
  };

  const fields = [
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'shift', label: 'Shift', type: 'select', options: ['Day', 'Evening', 'Night'] },
    { key: 'employeeNumber', label: 'Employee Number', type: 'text', placeholder: 'EMP-XXXX' },
    { key: 'operationCode', label: 'Operation Code', type: 'text', placeholder: 'OP-XXX' },
    { key: 'machineNumber', label: 'Machine Number', type: 'text', placeholder: 'MC-XX' },
    { key: 'workOrderNumber', label: 'Work Order', type: 'text', placeholder: 'WO-XXXXXX' },
    { key: 'quantityProduced', label: 'Quantity Produced', type: 'number' },
    { key: 'timeTaken', label: 'Time Taken', type: 'text', placeholder: 'e.g. 2h 30m' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
          Review & Validate Data
        </h3>
        <span className={cn(
          "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase",
          issues.some(i => i.severity === 'error') 
            ? "bg-red-100 text-red-700" 
            : issues.length > 0 
              ? "bg-amber-100 text-amber-700" 
              : "bg-green-100 text-green-700"
        )}>
          {issues.length === 0 ? 'Valid' : `${issues.length} Issues`}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map((field) => {
          const fieldIssue = issues.find(i => i.field === field.key);
          const hasError = fieldIssue?.severity === 'error';
          const hasWarning = fieldIssue?.severity === 'warning';

          return (
            <div key={field.key} className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase flex justify-between">
                {field.label}
                {fieldIssue && (
                  <span className={cn(
                    "flex items-center gap-1",
                    hasError ? "text-red-600" : "text-amber-600"
                  )}>
                    <AlertCircle className="h-2.5 w-2.5" />
                    {fieldIssue.severity}
                  </span>
                )}
              </label>
              
              {field.type === 'select' ? (
                <select
                  value={formData[field.key] || ''}
                  onChange={(e) => handleChange(field.key as keyof ExtractedData, e.target.value)}
                  className={cn(
                    "w-full px-3 py-2 text-sm bg-white border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all",
                    hasError ? "border-red-300 bg-red-50" : hasWarning ? "border-amber-300 bg-amber-50" : "border-slate-200"
                  )}
                >
                  <option value="">Select Shift</option>
                  {field.options?.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  value={formData[field.key] || ''}
                  onChange={(e) => handleChange(field.key as keyof ExtractedData, field.type === 'number' ? Number(e.target.value) : e.target.value)}
                  placeholder={field.placeholder}
                  className={cn(
                    "w-full px-3 py-2 text-sm bg-white border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all",
                    hasError ? "border-red-300 bg-red-50" : hasWarning ? "border-amber-300 bg-amber-50" : "border-slate-200"
                  )}
                />
              )}
              
              {fieldIssue && (
                <p className={cn(
                  "text-[10px] font-medium mt-1",
                  hasError ? "text-red-600" : "text-amber-600"
                )}>
                  {fieldIssue.message}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
        <button
          onClick={() => {
            if (document.extractedData) {
              setFormData(document.extractedData);
              setIssues(validateOperationalData(document.extractedData));
            }
          }}
          className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <RefreshCcw className="h-3.5 w-3.5" />
          Reset Changes
        </button>

        <button
          onClick={handleSave}
          disabled={isSaving || issues.some(i => i.severity === 'error')}
          className={cn(
            "flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all shadow-sm",
            isSaving || issues.some(i => i.severity === 'error')
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-100"
          )}
        >
          {isSaving ? (
            <RefreshCcw className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {document.status === 'reviewed' ? 'Update Record' : 'Save & Approve'}
        </button>
      </div>
    </div>
  );
}
