import { Case, CaseSearchParams } from '../types';
import { mockCaseSearchResults, simulateDelay } from '../api/mockData';

export const caseService = {
  async searchCases(params: CaseSearchParams): Promise<Case[]> {
    await simulateDelay(800);

    let results = [...mockCaseSearchResults];

    if (params.caseNumber) {
      results = results.filter((c) =>
        c.caseNumber.toLowerCase().includes(params.caseNumber!.toLowerCase())
      );
    }

    if (params.studentName) {
      results = results.filter((c) =>
        c.fullName.toLowerCase().includes(params.studentName!.toLowerCase())
      );
    }

    if (params.status && params.status !== 'all') {
      results = results.filter(
        (c) => c.status?.toLowerCase() === params.status!.toLowerCase()
      );
    }

    return results;
  },

  async getCaseById(caseNumber: string): Promise<Case | null> {
    await simulateDelay(500);
    return (
      mockCaseSearchResults.find((c) => c.caseNumber === caseNumber) || null
    );
  },

  async createCase(caseData: Partial<Case>): Promise<Case> {
    await simulateDelay(1000);
    const newCase: Case = {
      caseNumber: `${Math.floor(300000 + Math.random() * 10000)}`,
      fullName: caseData.fullName || 'NEW CASE',
      compliance: caseData.compliance || '-',
      hearing: caseData.hearing || '-',
      status: 'Active',
    };
    return newCase;
  },
};
