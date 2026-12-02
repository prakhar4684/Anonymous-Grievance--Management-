import { useState, useEffect, useCallback, useMemo } from 'react';
import { dashboardService } from '../services/dashboardService';

export function useOverallDashboard() {
  const [data, setData] = useState({
    statistics: { total: 0, pending: 0, inProgress: 0, resolved: 0 },
    coordinators: [],
    pages: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search queries
  const [coordinatorSearch, setCoordinatorSearch] = useState('');
  const [pageSearch, setPageSearch] = useState('');

  const fetchOverallDashboard = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await dashboardService.getOverallDashboard();
      
      setData({
        statistics: response?.statistics || { total: 0, pending: 0, inProgress: 0, resolved: 0 },
        coordinators: Array.isArray(response?.coordinators) ? response.coordinators : [],
        pages: Array.isArray(response?.pages) ? response.pages : [],
      });
    } catch (err) {
      setError(err.message || 'Failed to fetch platform dashboard analytics.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOverallDashboard();
  }, [fetchOverallDashboard]);

  // Filtered Coordinators list
  const filteredCoordinators = useMemo(() => {
    if (!data.coordinators) return [];
    if (!coordinatorSearch.trim()) return data.coordinators;

    const query = coordinatorSearch.toLowerCase().trim();
    return data.coordinators.filter((c) =>
      (c.coordinatorEmail || '').toLowerCase().includes(query)
    );
  }, [data.coordinators, coordinatorSearch]);

  // Filtered Pages list
  const filteredPages = useMemo(() => {
    if (!data.pages) return [];
    if (!pageSearch.trim()) return data.pages;

    const query = pageSearch.toLowerCase().trim();
    return data.pages.filter(
      (p) =>
        (p.pageName || p.name || '').toLowerCase().includes(query) ||
        (p.coordinatorEmail || '').toLowerCase().includes(query)
    );
  }, [data.pages, pageSearch]);

  return {
    statistics: data.statistics,
    coordinators: filteredCoordinators,
    allCoordinators: data.coordinators,
    pages: filteredPages,
    allPages: data.pages,
    isLoading,
    error,
    coordinatorSearch,
    setCoordinatorSearch,
    pageSearch,
    setPageSearch,
    refetch: fetchOverallDashboard,
  };
}
