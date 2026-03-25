import { useState, useCallback } from 'react';
import { Case, CaseSearchParams } from '../types';
import { caseService } from '../services/caseService';

interface UseCaseReturn {
  cases: Case[];
  isLoading: boolean;
  error: string | null;
  searchCases: (params: CaseSearchParams) => Promise<void>;
  clearResults: () => void;
}

export function useCase(): UseCaseReturn {
  const [cases, setCases] = useState<Case[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const searchCases = useCallback(async (params: CaseSearchParams) => {
    setIsLoading(true);
    setError(null);
    try {
      const results = await caseService.searchCases(params);
      setCases(results);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to search cases';
      setError(message);
      setCases([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setCases([]);
    setError(null);
  }, []);

  return {
    cases,
    isLoading,
    error,
    searchCases,
    clearResults,
  };
}
