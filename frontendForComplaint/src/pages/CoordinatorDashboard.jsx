import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCoordinatorDashboard } from '../hooks/useCoordinatorDashboard';
import PageContainer from '../components/layout/PageContainer';
import CoordinatorHeader from '../components/coordinator/CoordinatorHeader';
import PageCard from '../components/coordinator/PageCard';
import StatCard from '../components/common/StatCard';
import ComplaintCard from '../components/complaint/ComplaintCard';
import ComplaintTable from '../components/complaint/ComplaintTable';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import EmptyState from '../components/common/EmptyState';
import ErrorState from '../components/common/ErrorState';
import { COMPLAINT_STATUS } from '../utils/constants';
import {
  Inbox,
  Clock,
  PlayCircle,
  CheckCircle2,
  Folder,
  LayoutGrid,
  List,
  Search,
} from 'lucide-react';

export default function CoordinatorDashboard() {
  const { email } = useParams();
  const decodedEmail = email ? decodeURIComponent(email) : '';

  const {
    coordinator,
    coordinatorEmail: activeEmail,
    pages,
    complaints,
    allComplaints,
    statistics,
    isLoading,
    isUpdating,
    error,
    selectedStatus,
    setSelectedStatus,
    selectedPageId,
    setSelectedPageId,
    searchQuery,
    setSearchQuery,
    updateStatus,
    refetch,
  } = useCoordinatorDashboard(decodedEmail);

  const [viewMode, setViewMode] = useState('grid');

  const getPageComplaintCount = (pageId) => {
    const cleanId = pageId?._id || pageId?.pageId || pageId;
    return allComplaints.filter((c) => {
      const compPageId = c.pageId?._id || c.pageId?.pageId || c.pageId;
      return compPageId === cleanId;
    }).length;
  };

  const getPageName = (pageId) => {
    if (!pageId) return '';
    const cleanId = pageId?._id || pageId?.pageId || pageId;
    const found = pages.find((p) => (p._id || p.pageId || p.id) === cleanId);
    return found ? found.name : '';
  };

  return (
    <PageContainer maxWidth="max-w-7xl">
      <div className="space-y-8">
        
        {/* Header with Coordinator Details & Quick Actions */}
        <CoordinatorHeader
          coordinator={coordinator}
          coordinatorEmail={activeEmail || decodedEmail}
          onRefresh={refetch}
          isLoading={isLoading}
        />

        {/* Error State */}
        {error && !isLoading && (
          <ErrorState
            title="Failed to Load Dashboard"
            message={error}
            onRetry={refetch}
          />
        )}

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="space-y-8">
            <LoadingSkeleton variant="statGrid" />
            <div className="space-y-4">
              <div className="h-6 w-48 bg-slate-200 rounded-md animate-pulse" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-20 bg-white rounded-2xl border border-slate-200 animate-pulse" />
                ))}
              </div>
            </div>
            <LoadingSkeleton variant="card" count={3} />
          </div>
        )}

        {/* Main Dashboard Content */}
        {!isLoading && !error && (
          <>
            {/* 1. Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <StatCard
                title="Total Assigned"
                value={statistics.total}
                icon={Inbox}
                variant="dark"
                subtitle="All department grievances"
              />
              <StatCard
                title="Pending Review"
                value={statistics.pending}
                icon={Clock}
                variant="orange"
                subtitle="Awaiting initial assessment"
              />
              <StatCard
                title="In Progress"
                value={statistics.inProgress}
                icon={PlayCircle}
                variant="teal"
                subtitle="Active investigation & remediation"
              />
              <StatCard
                title="Resolved"
                value={statistics.resolved}
                icon={CheckCircle2}
                variant="emerald"
                subtitle="Successfully addressed"
              />
            </div>

            {/* 2. Assigned Department Pages Section */}
            {pages.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-[#224248] flex items-center gap-2">
                    <Folder className="w-4 h-4 text-[#44A1A4]" />
                    Assigned Departments & Categories ({pages.length})
                  </h2>
                  {selectedPageId !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => setSelectedPageId('ALL')}
                      className="text-xs text-[#325E6A] hover:text-[#224248] font-semibold underline"
                    >
                      Clear page filter
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {pages.map((p) => {
                    const id = p._id || p.pageId || p.id;
                    const isSelected = selectedPageId === id;
                    const count = getPageComplaintCount(id);

                    return (
                      <PageCard
                        key={id}
                        page={p}
                        complaintCount={count}
                        isSelected={isSelected}
                        onSelect={() =>
                          setSelectedPageId(isSelected ? 'ALL' : id)
                        }
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. Complaints Management Section */}
            <div className="space-y-4 pt-4 border-t border-[#224248]/15">
              {/* Filter and View Controls Bar */}
              <div className="bg-white rounded-2xl border border-[#224248]/15 p-4 shadow-subtle flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                
                {/* Search & Page Filter */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-[#325E6A] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search complaints by ID, title, or keywords..."
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white transition-all"
                    />
                  </div>

                  {/* Department Page dropdown filter */}
                  {pages.length > 0 && (
                    <select
                      value={selectedPageId}
                      onChange={(e) => setSelectedPageId(e.target.value)}
                      className="text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white"
                    >
                      <option value="ALL">All Categories ({allComplaints.length})</option>
                      {pages.map((p) => {
                        const id = p._id || p.pageId || p.id;
                        return (
                          <option key={id} value={id}>
                            {p.name || p.pageName} ({getPageComplaintCount(id)})
                          </option>
                        );
                      })}
                    </select>
                  )}
                </div>

                {/* Status Tabs & View Switcher */}
                <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5">
                  {/* Status Pills */}
                  <div className="inline-flex p-1 bg-slate-100 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setSelectedStatus('ALL')}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                        selectedStatus === 'ALL'
                          ? 'bg-[#224248] text-white shadow-2xs'
                          : 'text-[#325E6A] hover:text-[#224248]'
                      }`}
                    >
                      All ({allComplaints.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedStatus(COMPLAINT_STATUS.PENDING)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                        selectedStatus === COMPLAINT_STATUS.PENDING
                          ? 'bg-[#FF9A00] text-slate-950 font-bold shadow-2xs'
                          : 'text-[#325E6A] hover:text-[#224248]'
                      }`}
                    >
                      Pending ({statistics.pending})
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedStatus(COMPLAINT_STATUS.IN_PROGRESS)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                        selectedStatus === COMPLAINT_STATUS.IN_PROGRESS
                          ? 'bg-[#44A1A4] text-white shadow-2xs'
                          : 'text-[#325E6A] hover:text-[#224248]'
                      }`}
                    >
                      In Progress ({statistics.inProgress})
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedStatus(COMPLAINT_STATUS.RESOLVED)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                        selectedStatus === COMPLAINT_STATUS.RESOLVED
                          ? 'bg-emerald-600 text-white shadow-2xs'
                          : 'text-[#325E6A] hover:text-[#224248]'
                      }`}
                    >
                      Resolved ({statistics.resolved})
                    </button>
                  </div>

                  {/* View Mode Toggle */}
                  <div className="inline-flex p-1 bg-slate-100 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      className={`p-1.5 rounded-lg transition-colors ${
                        viewMode === 'grid'
                          ? 'bg-white text-[#224248] shadow-2xs'
                          : 'text-slate-500 hover:text-[#224248]'
                      }`}
                      title="Card Grid View"
                      aria-label="Card Grid View"
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('table')}
                      className={`p-1.5 rounded-lg transition-colors ${
                        viewMode === 'table'
                          ? 'bg-white text-[#224248] shadow-2xs'
                          : 'text-slate-500 hover:text-[#224248]'
                      }`}
                      title="Table View"
                      aria-label="Table View"
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Complaints List / Table View */}
              {complaints.length === 0 ? (
                <EmptyState
                  icon={Inbox}
                  title="No Complaints Found"
                  description={
                    searchQuery || selectedStatus !== 'ALL' || selectedPageId !== 'ALL'
                      ? 'No grievances match your current filters. Try changing or clearing filters.'
                      : 'You do not have any complaints submitted to your assigned departments yet.'
                  }
                  actionLabel={
                    searchQuery || selectedStatus !== 'ALL' || selectedPageId !== 'ALL'
                      ? 'Reset Filters'
                      : null
                  }
                  onAction={() => {
                    setSearchQuery('');
                    setSelectedStatus('ALL');
                    setSelectedPageId('ALL');
                  }}
                />
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {complaints.map((complaint) => (
                    <ComplaintCard
                      key={complaint.complaintId || complaint._id}
                      complaint={complaint}
                      onStatusChange={updateStatus}
                      pageName={getPageName(complaint.pageId)}
                      isUpdating={isUpdating}
                    />
                  ))}
                </div>
              ) : (
                <ComplaintTable
                  complaints={complaints}
                  pages={pages}
                  onStatusChange={updateStatus}
                  isUpdating={isUpdating}
                />
              )}
            </div>
          </>
        )}
      </div>
    </PageContainer>
  );
}
