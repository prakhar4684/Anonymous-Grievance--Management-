import { useState, useEffect, useCallback, useMemo } from 'react';
import { coordinatorService } from '../services/coordinatorService';
import { useToast } from '../context/ToastContext';

export function useCoordinatorDashboard(email) {
  const [data, setData] = useState({
    coordinator: null,
    coordinatorEmail: email || '',
    pages: [],
    complaints: [],
    statistics: { total: 0, pending: 0, inProgress: 0, resolved: 0 }
  });
  
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState(null);

  // Filters
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [selectedPageId, setSelectedPageId] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest'); // 'newest', 'oldest'

  const toast = useToast();

  const fetchDashboard = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [meRes, grievancesRes] = await Promise.all([
        coordinatorService.getMe(),
        coordinatorService.getGrievances(),
      ]);

      const coord = meRes?.coordinator || null;
      const dept = coord?.department;
      const pages = Array.isArray(meRes?.pages)
        ? meRes.pages
        : dept && typeof dept === 'object'
        ? [dept]
        : [];
      const complaints = Array.isArray(grievancesRes?.complaints)
        ? grievancesRes.complaints
        : [];
      const statistics = grievancesRes?.statistics || {
        total: complaints.length,
        pending: complaints.filter(
          (c) => c.status === 'Submitted' || c.status === 'Pending' || c.status === 'Under Review'
        ).length,
        inProgress: complaints.filter((c) => c.status === 'In Progress').length,
        resolved: complaints.filter((c) => c.status === 'Resolved').length,
      };

      setData({
        coordinator: coord,
        coordinatorEmail: coord?.email || email || '',
        pages,
        complaints,
        statistics,
      });
    } catch (err) {
      setError(err.message || 'Failed to fetch coordinator dashboard.');
    } finally {
      setIsLoading(false);
    }
  }, [email]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // Status update mutation
  const updateStatus = async (complaintId, statusData) => {
    if (!complaintId || !statusData) return false;
    const targetStatus = typeof statusData === 'string' ? statusData : statusData.status;

    setIsUpdating(true);
    try {
      await coordinatorService.updateComplaintStatus(complaintId, statusData);
      
      // Optimistically update local complaints list & recalculated statistics
      setData((prev) => {
        const updatedComplaints = prev.complaints.map((item) => {
          const id = item._id || item.complaintId;
          if (id === complaintId || item.complaintId === complaintId) {
            return {
              ...item,
              status: targetStatus,
              rejectionReason: statusData.rejectionReason || item.rejectionReason,
              internalRemarks: statusData.remark || item.internalRemarks,
              updatedAt: new Date().toISOString(),
            };
          }
          return item;
        });

        const pending = updatedComplaints.filter((c) =>
          c.status === 'Submitted' || c.status === 'Pending' || c.status === 'Under Review'
        ).length;
        const inProgress = updatedComplaints.filter((c) => c.status === 'In Progress').length;
        const resolved = updatedComplaints.filter((c) => c.status === 'Resolved').length;

        return {
          ...prev,
          complaints: updatedComplaints,
          statistics: {
            total: updatedComplaints.length,
            pending,
            inProgress,
            resolved,
          },
        };
      });

      toast.success(`Complaint status successfully updated to "${targetStatus}"`);
      return true;
    } catch (err) {
      toast.error(err.message || 'Failed to update complaint status.');
      // Re-fetch to ensure sync with server state
      fetchDashboard();
      return false;
    } finally {
      setIsUpdating(false);
    }
  };

  // Filtered & sorted complaints
  const filteredComplaints = useMemo(() => {
    if (!data.complaints) return [];

    return data.complaints
      .filter((complaint) => {
        // Status filter
        if (selectedStatus !== 'ALL' && complaint.status !== selectedStatus) {
          return false;
        }
        // Page filter
        if (selectedPageId !== 'ALL') {
          const compPageId = complaint.pageId?._id || complaint.pageId?.pageId || complaint.pageId;
          if (compPageId !== selectedPageId) return false;
        }
        // Search query filter (matches ID, title, description)
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase().trim();
          const matchId = (complaint.complaintId || '').toLowerCase().includes(query);
          const matchTitle = (complaint.title || '').toLowerCase().includes(query);
          const matchDesc = (complaint.description || '').toLowerCase().includes(query);
          if (!matchId && !matchTitle && !matchDesc) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const dateA = new Date(a.createdAt || 0).getTime();
        const dateB = new Date(b.createdAt || 0).getTime();
        return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
      });
  }, [data.complaints, selectedStatus, selectedPageId, searchQuery, sortBy]);

  return {
    coordinator: data.coordinator,
    coordinatorEmail: data.coordinatorEmail,
    pages: data.pages,
    complaints: filteredComplaints,
    allComplaints: data.complaints,
    statistics: data.statistics,
    isLoading,
    isUpdating,
    error,
    selectedStatus,
    setSelectedStatus,
    selectedPageId,
    setSelectedPageId,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    updateStatus,
    refetch: fetchDashboard,
  };
}
