import { ExtractedData, ConfidenceScores, OperationalDocument } from '@/types';

/**
 * Simulates AI-based data extraction from a document.
 * In a real-world scenario, this would call an API like OpenAI (GPT-4o), 
 * Google Cloud Vision, or AWS Textract.
 */
export async function extractDataFromDocument(doc: OperationalDocument): Promise<{
  data: ExtractedData;
  confidence: ConfidenceScores;
}> {
  // Simulate network/processing latency
  await new Promise((resolve) => setTimeout(resolve, 3000));

  // Mock extraction logic based on the "sample" requirements
  // We use some randomness to simulate real AI behavior with varying confidence
  const mockData: ExtractedData = {
    date: new Date().toISOString().split('T')[0],
    shift: Math.random() > 0.5 ? 'Day' : 'Night',
    employeeNumber: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
    operationCode: `OP-${Math.floor(100 + Math.random() * 900)}`,
    machineNumber: `MC-${Math.floor(10 + Math.random() * 90)}`,
    workOrderNumber: `WO-${Math.floor(100000 + Math.random() * 900000)}`,
    quantityProduced: Math.floor(50 + Math.random() * 500),
    timeTaken: `${Math.floor(1 + Math.random() * 8)}h ${Math.floor(Math.random() * 60)}m`,
  };

  const mockConfidence: ConfidenceScores = {
    date: 0.98,
    shift: 0.95,
    employeeNumber: 0.88 + Math.random() * 0.1,
    operationCode: 0.92,
    machineNumber: 0.85 + Math.random() * 0.1,
    workOrderNumber: 0.75 + Math.random() * 0.2, // Lower confidence for handwritten numbers
    quantityProduced: 0.82 + Math.random() * 0.15,
    timeTaken: 0.70 + Math.random() * 0.25,
  };

  return {
    data: mockData,
    confidence: mockConfidence,
  };
}

export function getConfidenceColor(score: number): string {
  if (score >= 0.9) return 'text-green-600';
  if (score >= 0.7) return 'text-amber-600';
  return 'text-red-600';
}

export function getConfidenceBg(score: number): string {
  if (score >= 0.9) return 'bg-green-50 border-green-200';
  if (score >= 0.7) return 'bg-amber-50 border-amber-200';
  return 'bg-red-50 border-red-200';
}
