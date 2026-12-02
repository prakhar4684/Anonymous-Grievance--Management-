import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useOverallDashboard } from '../hooks/useOverallDashboard';
import PageContainer from '../components/layout/PageContainer';
import StatCard from '../components/common/StatCard';
import StatusDistributionChart from '../components/dashboard/StatusDistributionChart';
import CoordinatorMetricsChart from '../components/dashboard/CoordinatorMetricsChart';
import PageMetricsChart from '../components/dashboard/PageMetricsChart';
import CoordinatorTable from '../components/dashboard/CoordinatorTable';
import PageTable from '../components/dashboard/PageTable';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import ErrorState from '../components/common/ErrorState';
import Button from '../components/common/Button';
import {
  Inbox,
  Clock,
  PlayCircle,
  CheckCircle2,
  RefreshCw,
  PlusCircle,
  Globe,
} from 'lucide-react';

export default function OverallDashboard() {
  const {
    statistics,
    coordinators,
    allCoordinators,
    pages,
    allPages,
    isLoading,
    error,
    coordinatorSearch,
    setCoordinatorSearch,
    pageSearch,
    setPageSearch,
    refetch,
  } = useOverallDashboard();

  const [activeTab, setActiveTab] = useState('all');

  return (
    <PageContainer
      maxWidth="max-w-7xl"
      badge={
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#d7eff1] text-[#224248] rounded-full text-xs font-semibold border border-[#44A1A4]/30">
          <Globe className="w-3.5 h-3.5 text-[#224248]" /> Public Platform Transparency
        </div>
      }
      title="Public Grievance Analytics"
      subtitle="Open platform metrics tracking overall submission volumes, departmental distribution, and resolution progress."
      actions={
        <div className="flex items-center gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={refetch}
            isLoading={isLoading}
            leftIcon={RefreshCw}
            className="text-xs"
          >
            Refresh Data
          </Button>

          <Button
            as={Link}
            to="/submit"
            variant="accent"
            size="sm"
            leftIcon={PlusCircle}
            className="text-xs shadow-sm"
          >
            Submit Grievance
          </Button>
        </div>
      }
    >
      <div className="space-y-8">
        
        {/* Error State */}
        {error && !isLoading && (
          <ErrorState
            title="Failed to Load Analytics"
            message={error}
            onRetry={refetch}
          />
        )}

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="space-y-8">
            <LoadingSkeleton variant="statGrid" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="h-80 bg-white rounded-2xl border border-slate-200 animate-pulse" />
              <div className="lg:col-span-2 h-80 bg-white rounded-2xl border border-slate-200 animate-pulse" />
            </div>
            <LoadingSkeleton variant="table" count={5} />
          </div>
        )}

        {/* Dashboard Analytics Content */}
        {!isLoading && !error && (
          <>
            {/* Top KPI Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <StatCard
                title="Total Complaints"
                value={statistics.total}
                icon={Inbox}
                variant="dark"
                subtitle="All logged submissions"
              />
              <StatCard
                title="Pending Review"
                value={statistics.pending}
                icon={Clock}
                variant="orange"
                subtitle="Awaiting coordinator review"
              />
              <StatCard
                title="In Progress"
                value={statistics.inProgress}
                icon={PlayCircle}
                variant="teal"
                subtitle="Under active investigation"
              />
              <StatCard
                title="Resolved Concerns"
                value={statistics.resolved}
                icon={CheckCircle2}
                variant="emerald"
                subtitle="Successfully addressed"
              />
            </div>

            {/* Visual Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Donut Chart: Status distribution */}
              <div className="lg:col-span-1">
                <StatusDistributionChart statistics={statistics} />
              </div>

              {/* Stacked Bar Chart: Coordinator workload */}
              <div className="lg:col-span-2">
                <CoordinatorMetricsChart coordinators={allCoordinators} />
              </div>
            </div>

            {/* Department Breakdown Bar Chart */}
            <div>
              <PageMetricsChart pages={allPages} />
            </div>

            {/* Breakdown Tables Section with Tab Controls */}
            <div className="space-y-4 pt-4 border-t border-[#224248]/15">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h2 className="text-lg font-bold text-[#224248]">
                  Granular Breakdowns
                </h2>

                <div className="inline-flex p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setActiveTab('all')}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                      activeTab === 'all'
                        ? 'bg-white text-[#224248] shadow-2xs'
                        : 'text-[#325E6A] hover:text-[#224248]'
                    }`}
                  >
                    View All
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('coordinators')}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                      activeTab === 'coordinators'
                        ? 'bg-white text-[#224248] shadow-2xs'
                        : 'text-[#325E6A] hover:text-[#224248]'
                    }`}
                  >
                    Coordinators ({allCoordinators.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('pages')}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                      activeTab === 'pages'
                        ? 'bg-white text-[#224248] shadow-2xs'
                        : 'text-[#325E6A] hover:text-[#224248]'
                    }`}
                  >
                    Departments / Pages ({allPages.length})
                  </button>
                </div>
              </div>

              {/* Tables */}
              <div className="space-y-6">
                {(activeTab === 'all' || activeTab === 'coordinators') && (
                  <CoordinatorTable
                    coordinators={coordinators}
                    searchQuery={coordinatorSearch}
                    onSearchChange={setCoordinatorSearch}
                  />
                )}

                {(activeTab === 'all' || activeTab === 'pages') && (
                  <PageTable
                    pages={pages}
                    searchQuery={pageSearch}
                    onSearchChange={setPageSearch}
                  />
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </PageContainer>
  );
}
