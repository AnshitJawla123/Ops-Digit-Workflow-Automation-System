import { OperationalDocument, DashboardStats } from '@/types';

export function calculateDashboardStats(documents: OperationalDocument[]): DashboardStats {
  const stats: DashboardStats = {
    totalUploads: documents.length,
    validationFailures: 0,
    totalQuantity: 0,
    shiftSummaries: {},
    machineSummaries: {},
  };

  documents.forEach((doc) => {
    // Check for validation failures (at least one error)
    if (doc.validationIssues?.some((issue) => issue.severity === 'error')) {
      stats.validationFailures++;
    }

    if (doc.extractedData) {
      const { shift, machineNumber, quantityProduced } = doc.extractedData;

      // Quantity summary
      if (quantityProduced && typeof quantityProduced === 'number') {
        stats.totalQuantity += quantityProduced;
      }

      // Shift summary
      if (shift) {
        stats.shiftSummaries[shift] = (stats.shiftSummaries[shift] || 0) + 1;
      }

      // Machine summary
      if (machineNumber) {
        stats.machineSummaries[machineNumber] = (stats.machineSummaries[machineNumber] || 0) + 1;
      }
    }
  });

  return stats;
}
