import { ExtractedData, ValidationIssue } from '@/types';

export function validateOperationalData(data: ExtractedData): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  // Mandatory fields
  const mandatoryFields: (keyof ExtractedData)[] = [
    'date',
    'shift',
    'employeeNumber',
    'workOrderNumber',
    'quantityProduced',
  ];

  mandatoryFields.forEach((field) => {
    if (!data[field]) {
      const fieldName = field as string;
      issues.push({
        field: fieldName,
        message: `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required.`,
        severity: 'error',
      });
    }
  });

  // Shift validation
  if (data.shift && !['Day', 'Night', 'Evening'].includes(data.shift)) {
    issues.push({
      field: 'shift',
      message: 'Invalid shift value. Must be Day, Night, or Evening.',
      severity: 'error',
    });
  }

  // Machine code format (example: MC-XX)
  if (data.machineNumber && !/^MC-\d+$/.test(data.machineNumber)) {
    issues.push({
      field: 'machineNumber',
      message: 'Invalid machine number format. Expected MC-XX.',
      severity: 'warning',
    });
  }

  // Suspicious numeric values
  if (data.quantityProduced !== undefined) {
    if (data.quantityProduced <= 0) {
      issues.push({
        field: 'quantityProduced',
        message: 'Quantity produced must be greater than zero.',
        severity: 'error',
      });
    } else if (data.quantityProduced > 1000) {
      issues.push({
        field: 'quantityProduced',
        message: 'Suspiciously high quantity. Please verify.',
        severity: 'warning',
      });
    }
  }

  // Employee Number format
  if (data.employeeNumber && !/^EMP-\d+$/.test(data.employeeNumber)) {
    issues.push({
      field: 'employeeNumber',
      message: 'Invalid employee number format. Expected EMP-XXXX.',
      severity: 'warning',
    });
  }

  return issues;
}
