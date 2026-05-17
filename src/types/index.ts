export type DocumentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'reviewed';

export interface ExtractedData {
  date?: string;
  shift?: string;
  employeeNumber?: string;
  operationCode?: string;
  machineNumber?: string;
  workOrderNumber?: string;
  quantityProduced?: number;
  timeTaken?: string;
  [key: string]: any;
}

export interface ConfidenceScores {
  [key: string]: number; // 0 to 1
}

export interface ValidationIssue {
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface OperationalDocument {
  id: string;
  fileName: string;
  fileType: string;
  fileUrl: string;
  uploadedAt: string;
  status: DocumentStatus;
  extractedData?: ExtractedData;
  confidenceScores?: ConfidenceScores;
  validationIssues?: ValidationIssue[];
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface DashboardStats {
  totalUploads: number;
  validationFailures: number;
  totalQuantity: number;
  shiftSummaries: Record<string, number>;
  machineSummaries: Record<string, number>;
}
