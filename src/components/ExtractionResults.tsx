'use client';

import React from 'react';
import { AlertCircle, CheckCircle2, Info, Zap } from 'lucide-react';
import { ExtractedData, ConfidenceScores } from '@/types';
import { cn } from '@/lib/utils';
import { getConfidenceColor, getConfidenceBg } from '@/lib/extraction';

interface ExtractionResultsProps {
  data: ExtractedData;
  confidence: ConfidenceScores;
  className?: string;
}

export function ExtractionResults({ data, confidence, className }: ExtractionResultsProps) {
  const fields = [
    { key: 'date', label: 'Date', icon: Info },
    { key: 'shift', label: 'Shift', icon: Zap },
    { key: 'employeeNumber', label: 'Employee #', icon: Info },
    { key: 'operationCode', label: 'Op Code', icon: Info },
    { key: 'machineNumber', label: 'Machine #', icon: Info },
    { key: 'workOrderNumber', label: 'Work Order', icon: Info },
    { key: 'quantityProduced', label: 'Quantity', icon: Info },
    { key: 'timeTaken', label: 'Time Taken', icon: Info },
  ];

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
          AI Extraction Results
        </h3>
        <div className="flex items-center gap-2 text-[10px] font-bold">
          <span className="flex items-center gap-1 text-green-600">
            <div className="h-1.5 w-1.5 rounded-full bg-green-600" /> High
          </span>
          <span className="flex items-center gap-1 text-amber-600">
            <div className="h-1.5 w-1.5 rounded-full bg-amber-600" /> Medium
          </span>
          <span className="flex items-center gap-1 text-red-600">
            <div className="h-1.5 w-1.5 rounded-full bg-red-600" /> Low
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map((field) => {
          const value = data[field.key];
          const score = confidence[field.key] || 0;
          const colorClass = getConfidenceColor(score);
          const bgClass = getConfidenceBg(score);

          return (
            <div 
              key={field.key}
              className={cn(
                "p-3 rounded-lg border transition-all duration-200",
                bgClass
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase">
                  {field.label}
                </span>
                <span className={cn("text-[10px] font-black", colorClass)}>
                  {Math.round(score * 100)}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-900">
                  {value || 'Not found'}
                </span>
                {score < 0.8 && (
                  <AlertCircle className="h-3.5 w-3.5 text-amber-500" />
                )}
                {score >= 0.9 && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {Object.values(confidence).some(s => s < 0.8) && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex gap-3">
          <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0" />
          <div className="text-xs text-amber-800">
            <p className="font-bold mb-0.5">Review Required</p>
            <p>Some fields have low confidence scores. Please verify the extracted data against the document.</p>
          </div>
        </div>
      )}
    </div>
  );
}
