import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { instituteService } from '../services/instituteService';
import PageContainer from '../components/layout/PageContainer';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import StatCard from '../components/common/StatCard';
import StatusBadge from '../components/common/StatusBadge';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import EmptyState from '../components/common/EmptyState';
import ComplaintDetailModal from '../components/complaint/ComplaintDetailModal';
import {
  Building2,
  FolderPlus,
  Folder,
  Mail,
  UserCheck,
  Lock,
  LogOut,
  Trash2,
  Inbox,
  Clock,
  PlayCircle,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Search,
  Eye,
  RefreshCw,
  PlusCircle,
  Users,
  ExternalLink,
  Edit3,
  UserX,
  BadgeAlert,
  IdCard,
} from 'lucide-react';
import { formatDateTime } from '../utils/formatDate';

export default function InstituteDashboard() {
  const { institute, instituteLogout } = useAuth();
  const toast = useToast();

  const [dashboardData, setDashboardData] = useState({
    organization: null,
    departments: [],
    coordinators: [],
    complaints: [],
    statistics: {
      totalComplaints: 0,
      pendingComplaints: 0,
      inProgressComplaints: 0,
      resolvedComplaints: 0,
      unassignedComplaints: 0,
    },
  });

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Tab: 'departments' | 'coordinators' | 'complaints'
  const [activeTab, setActiveTab] = useState('departments');

  // Modal: Add Department
  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
  const [deptName, setDeptName] = useState('');
  const [isCreatingDept, setIsCreatingDept] = useState(false);

  // Modal: Delete Department
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deptToDelete, setDeptToDelete] = useState(null);
  const [isDeletingDept, setIsDeletingDept] = useState(false);

  // Modal: Add Coordinator
  const [isCoordModalOpen, setIsCoordModalOpen] = useState(false);
  const [coordForm, setCoordForm] = useState({
    name: '',
    employeeId: '',
    email: '',
    pageId: '',
    designation: 'Department Coordinator',
    phone: '',
    password: '',
  });
  const [isCreatingCoord, setIsCreatingCoord] = useState(false);

  // Modal: Inspect Individual Coordinator Dashboard
  const [inspectCoord, setInspectCoord] = useState(null);
  const [inspectData, setInspectData] = useState(null);
  const [isLoadingInspect, setIsLoadingInspect] = useState(false);

  // Modal: View Complaint Details
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  // Modal: Assign / Reassign Coordinator to Complaint
  const [assigningComplaint, setAssigningComplaint] = useState(null);
  const [selectedCoordForAssign, setSelectedCoordForAssign] = useState('');
  const [isAssigning, setIsAssigning] = useState(false);

  // Complaint filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [departmentFilter, setDepartmentFilter] = useState('ALL');

  // Load institute dashboard data
  const fetchDashboard = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [profileData, departmentsData, coordsData, grievancesData] = await Promise.all([
        instituteService.getMe(),
        instituteService.getDepartments(),
        instituteService.getCoordinators(),
        instituteService.getGrievances(),
      ]);

      setDashboardData({
        organization: profileData.organization || institute,
        departments: Array.isArray(departmentsData) ? departmentsData : [],
        coordinators: Array.isArray(coordsData) ? coordsData : [],
        complaints: Array.isArray(grievancesData) ? grievancesData : [],
        statistics: profileData.statistics || {
          totalComplaints: grievancesData?.length || 0,
          pendingComplaints: 0,
          inProgressComplaints: 0,
          resolvedComplaints: 0,
          unassignedComplaints: 0,
        },
      });
    } catch (err) {
      setError(err.message || 'Failed to load institute dashboard.');
      toast.error(err.message || 'Failed to load institute workspace.');
    } finally {
      setIsLoading(false);
    }
  }, [institute, toast]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // Handle Create Department
  const handleCreateDepartment = async (e) => {
    e.preventDefault();
    if (!deptName.trim()) {
      toast.error('Please enter a department name.');
      return;
    }

    setIsCreatingDept(true);
    try {
      await instituteService.createDepartment({ name: deptName.trim() });
      toast.success(`Department "${deptName.trim()}" created successfully!`);
      setDeptName('');
      setIsDeptModalOpen(false);
      fetchDashboard();
    } catch (err) {
      toast.error(err.message || 'Failed to create department.');
    } finally {
      setIsCreatingDept(false);
    }
  };

  // Handle Delete Department
  const handleConfirmDeleteDept = async () => {
    if (!deptToDelete) return;
    setIsDeletingDept(true);
    try {
      const id = deptToDelete._id || deptToDelete.pageId;
      await instituteService.deleteDepartment(id);
      toast.success(`Department "${deptToDelete.name}" deleted.`);
      setIsDeleteModalOpen(false);
      setDeptToDelete(null);
      fetchDashboard();
    } catch (err) {
      toast.error(err.message || 'Failed to delete department.');
    } finally {
      setIsDeletingDept(false);
    }
  };

  // Handle Create Coordinator
  const handleCreateCoordinator = async (e) => {
    e.preventDefault();
    if (!coordForm.name.trim() || !coordForm.email.trim() || !coordForm.pageId) {
      toast.error('Please provide coordinator name, official email, and assigned department.');
      return;
    }

    setIsCreatingCoord(true);
    try {
      const res = await instituteService.createCoordinator({
        name: coordForm.name.trim(),
        employeeId: coordForm.employeeId.trim(),
        email: coordForm.email.trim().toLowerCase(),
        pageId: coordForm.pageId,
        designation: coordForm.designation.trim(),
        phone: coordForm.phone.trim(),
        password: coordForm.password.trim(),
      });

      toast.success(`Coordinator "${res.coordinator?.name}" registered successfully!`);
      setCoordForm({
        name: '',
        employeeId: '',
        email: '',
        pageId: '',
        designation: 'Department Coordinator',
        phone: '',
        password: '',
      });
      setIsCoordModalOpen(false);
      fetchDashboard();
    } catch (err) {
      toast.error(err.message || 'Failed to create coordinator account.');
    } finally {
      setIsCreatingCoord(false);
    }
  };

  // Handle Inspect Coordinator Dashboard
  const handleOpenInspectCoordinator = async (coord) => {
    setInspectCoord(coord);
    setIsLoadingInspect(true);
    setInspectData(null);
    try {
      const data = await instituteService.getCoordinatorDashboard(coord._id);
      setInspectData(data);
    } catch (err) {
      toast.error(err.message || 'Failed to access coordinator dashboard.');
    } finally {
      setIsLoadingInspect(false);
    }
  };

  // Handle Reassign Grievance
  const handleAssignCoordinatorSubmit = async (e) => {
    e.preventDefault();
    if (!assigningComplaint || !selectedCoordForAssign) return;

    setIsAssigning(true);
    try {
      await instituteService.assignGrievance(assigningComplaint._id, selectedCoordForAssign);
      toast.success('Complaint coordinator assigned successfully!');
      setAssigningComplaint(null);
      setSelectedCoordForAssign('');
      fetchDashboard();
    } catch (err) {
      toast.error(err.message || 'Failed to assign coordinator.');
    } finally {
      setIsAssigning(false);
    }
  };

  const org = dashboardData.organization || institute;
  const { statistics, departments, coordinators, complaints } = dashboardData;

  // Filter complaints
  const filteredComplaints = complaints.filter((c) => {
    if (statusFilter !== 'ALL' && c.status !== statusFilter) return false;
    if (departmentFilter !== 'ALL') {
      const cPageId = c.pageId?._id || c.pageId;
      if (cPageId !== departmentFilter) return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchId = (c.complaintId || '').toLowerCase().includes(q);
      const matchTitle = (c.title || '').toLowerCase().includes(q);
      const matchDesc = (c.description || '').toLowerCase().includes(q);
      if (!matchId && !matchTitle && !matchDesc) return false;
    }
    return true;
  });

  return (
    <PageContainer maxWidth="max-w-7xl">
      <div className="space-y-8">
        
        {/* Institute Header Banner */}
        <div className="bg-white dark:bg-[#122428] rounded-2xl border border-[#224248]/15 dark:border-[#325E6A]/40 p-6 shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#224248] dark:bg-[#18343b] text-white flex items-center justify-center shadow-xs">
              <Building2 className="w-6 h-6 text-[#44A1A4]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#224248] dark:text-[#d7eff1]">
                  {org?.name || 'Institute Workspace'}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#d7eff1] dark:bg-[#18343b] text-[#224248] dark:text-[#d7eff1] border border-[#44A1A4]/30">
                  {org?.organizationId || 'INSTITUTE'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#325E6A] dark:text-[#7fc9cf] font-medium mt-0.5">
                {org?.email || 'admin@college.edu'} • Multi-Tenant Private Workspace • Departments & Coordinators
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-end md:self-center flex-wrap">
            <Button
              variant="secondary"
              size="sm"
              onClick={fetchDashboard}
              leftIcon={RefreshCw}
              className="text-xs"
            >
              Refresh
            </Button>
            <Button
              variant="accent"
              size="sm"
              onClick={() => setIsDeptModalOpen(true)}
              leftIcon={FolderPlus}
              className="text-xs shadow-sm"
            >
              Add Department
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsCoordModalOpen(true)}
              leftIcon={PlusCircle}
              className="text-xs shadow-sm dark:bg-[#1c3c43]"
            >
              Add Coordinator
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={instituteLogout}
              leftIcon={LogOut}
              className="text-xs text-rose-600 border-rose-200 hover:bg-rose-50 dark:hover:bg-rose-950/40"
            >
              Sign Out
            </Button>
          </div>
        </div>

        {/* Top KPI Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard
            title="Total Complaints"
            value={statistics.totalComplaints || complaints.length}
            icon={Inbox}
            variant="dark"
            subtitle="Campus grievances logged"
          />
          <StatCard
            title="Pending Review"
            value={statistics.pendingComplaints || 0}
            icon={Clock}
            variant="orange"
            subtitle="Awaiting coordinator action"
          />
          <StatCard
            title="In Progress"
            value={statistics.inProgressComplaints || 0}
            icon={PlayCircle}
            variant="teal"
            subtitle="Under investigation"
          />
          <StatCard
            title="Resolved Issues"
            value={statistics.resolvedComplaints || 0}
            icon={CheckCircle2}
            variant="emerald"
            subtitle="Remediated & closed"
          />
          <StatCard
            title="Departments & Coords"
            value={`${departments.length} / ${coordinators.length}`}
            icon={Users}
            variant="default"
            subtitle="Active structure"
          />
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#325E6A]/40 pb-2">
          <div className="inline-flex p-1 bg-slate-100 dark:bg-[#122428] rounded-xl border border-slate-200/60 dark:border-[#325E6A]/30 flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('departments')}
              className={`text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'departments'
                  ? 'bg-[#224248] text-white shadow-2xs'
                  : 'text-[#325E6A] dark:text-slate-300 hover:text-[#224248]'
              }`}
            >
              <Folder className="w-4 h-4" />
              Departments ({departments.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('coordinators')}
              className={`text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'coordinators'
                  ? 'bg-[#224248] text-white shadow-2xs'
                  : 'text-[#325E6A] dark:text-slate-300 hover:text-[#224248]'
              }`}
            >
              <Users className="w-4 h-4" />
              Coordinators & Employees ({coordinators.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('complaints')}
              className={`text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'complaints'
                  ? 'bg-[#224248] text-white shadow-2xs'
                  : 'text-[#325E6A] dark:text-slate-300 hover:text-[#224248]'
              }`}
            >
              <Inbox className="w-4 h-4" />
              Campus Grievances ({complaints.length})
            </button>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="space-y-4">
            <LoadingSkeleton variant="card" count={3} />
          </div>
        )}

        {/* TAB 1: DEPARTMENTS */}
        {!isLoading && activeTab === 'departments' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#325E6A] dark:text-slate-400 font-medium">
                Configure departments and assign coordinators to route incoming anonymous complaints automatically.
              </p>
              <Button
                variant="accent"
                size="sm"
                onClick={() => setIsDeptModalOpen(true)}
                leftIcon={FolderPlus}
                className="text-xs"
              >
                New Department
              </Button>
            </div>

            {departments.length === 0 ? (
              <EmptyState
                icon={Folder}
                title="No Departments Configured"
                description="Add departments (e.g. Academic Issues, Hostel & Mess, Infrastructure) to receive grievances."
                actionLabel="Create Department"
                onAction={() => setIsDeptModalOpen(true)}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {departments.map((dept) => {
                  const id = dept._id || dept.pageId;
                  const deptComplaints = complaints.filter(
                    (c) => (c.pageId?._id || c.pageId) === id
                  );
                  const assignedCoord = dept.assignedCoordinatorId;

                  return (
                    <Card
                      key={id}
                      padding="default"
                      className="bg-white dark:bg-[#122428] border-[#224248]/15 dark:border-[#325E6A]/40 flex flex-col justify-between space-y-4 hover:border-[#44A1A4]/60 transition-all shadow-subtle"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-xl bg-[#d7eff1] dark:bg-[#18343b] text-[#224248] dark:text-[#44A1A4] flex items-center justify-center">
                              <Folder className="w-5 h-5 text-[#224248] dark:text-[#44A1A4]" />
                            </div>
                            <div>
                              <h3 className="text-sm font-bold text-[#224248] dark:text-[#d7eff1]">
                                {dept.name}
                              </h3>
                              <span className="text-2xs text-[#44A1A4] font-semibold">
                                {deptComplaints.length} Grievance{deptComplaints.length === 1 ? '' : 's'}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setDeptToDelete(dept);
                              setIsDeleteModalOpen(true);
                            }}
                            title="Delete department"
                            className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Coordinator Details Box */}
                        <div className="p-3 bg-slate-50 dark:bg-[#0e1d20] rounded-xl border border-slate-100 dark:border-[#325E6A]/30 space-y-1.5 text-xs">
                          {assignedCoord ? (
                            <>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-semibold truncate">
                                  <UserCheck className="w-3.5 h-3.5 text-[#44A1A4] flex-shrink-0" />
                                  <span className="truncate">{assignedCoord.name || dept.coordinatorName}</span>
                                </div>
                                {assignedCoord.employeeId && (
                                  <span className="px-1.5 py-0.2 rounded bg-slate-200 dark:bg-[#18343b] text-2xs font-mono font-bold text-slate-700 dark:text-[#d7eff1]">
                                    {assignedCoord.employeeId}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-2xs truncate">
                                <Mail className="w-3 h-3 text-slate-400 flex-shrink-0" />
                                <span className="truncate">{assignedCoord.email || dept.coordinatorEmail}</span>
                              </div>
                            </>
                          ) : (
                            <div className="text-amber-600 dark:text-amber-400 text-xs font-medium flex items-center gap-1.5">
                              <BadgeAlert className="w-4 h-4 text-amber-500 flex-shrink-0" />
                              <span>No coordinator assigned yet</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 dark:border-[#325E6A]/20 flex items-center justify-between text-2xs text-[#325E6A] dark:text-slate-400">
                        <span>Active for Public Submissions</span>
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: COORDINATORS & EMPLOYEES */}
        {!isLoading && activeTab === 'coordinators' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#325E6A] dark:text-slate-400 font-medium">
                Manage your department coordinators, official Employee IDs, and inspect individual coordinator dashboards.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsCoordModalOpen(true)}
                leftIcon={PlusCircle}
                className="text-xs dark:bg-[#1c3c43]"
              >
                Add Coordinator Account
              </Button>
            </div>

            {coordinators.length === 0 ? (
              <EmptyState
                icon={Users}
                title="No Coordinators Registered"
                description="Create coordinator accounts with their official employee IDs to handle grievance resolution."
                actionLabel="Add First Coordinator"
                onAction={() => setIsCoordModalOpen(true)}
              />
            ) : (
              <div className="bg-white dark:bg-[#122428] rounded-2xl border border-[#224248]/15 dark:border-[#325E6A]/40 overflow-hidden shadow-subtle">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-[#0e1d20] border-b border-slate-200/80 dark:border-[#325E6A]/40 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-2xs">
                        <th className="py-3 px-4">Employee ID</th>
                        <th className="py-3 px-4">Coordinator Name</th>
                        <th className="py-3 px-4">Official Email</th>
                        <th className="py-3 px-4">Assigned Department</th>
                        <th className="py-3 px-4">Account Status</th>
                        <th className="py-3 px-4 text-right">Authorized Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-[#325E6A]/30 text-slate-700 dark:text-[#d7eff1]">
                      {coordinators.map((c) => {
                        const deptName = c.pageId?.name || departments.find(d => (d._id || d.pageId) === (c.pageId?._id || c.pageId))?.name || 'Unassigned';
                        return (
                          <tr key={c._id} className="hover:bg-slate-50/50 dark:hover:bg-[#18343b]/40 transition-colors">
                            <td className="py-3 px-4 font-mono font-bold text-[#224248] dark:text-[#44A1A4]">
                              {c.employeeId || 'EMP-AUTO'}
                            </td>
                            <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-100">
                              <div>{c.name}</div>
                              <span className="text-2xs text-slate-400 font-normal">{c.designation || 'Coordinator'}</span>
                            </td>
                            <td className="py-3 px-4 font-medium text-slate-600 dark:text-slate-300">
                              {c.email}
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded-lg text-2xs font-semibold bg-[#d7eff1] dark:bg-[#18343b] text-[#224248] dark:text-[#d7eff1] border border-[#44A1A4]/30">
                                {deptName}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                {c.isActive ? (
                                  <span className="px-2 py-0.5 rounded-full text-2xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300">
                                    Active
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 rounded-full text-2xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-300">
                                    Inactive
                                  </span>
                                )}
                                {c.isActivated ? (
                                  <span className="px-2 py-0.5 rounded-full text-2xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 dark:bg-teal-950/40 dark:text-teal-300">
                                    Activated
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 rounded-full text-2xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300">
                                    Invitation Sent
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => handleOpenInspectCoordinator(c)}
                                leftIcon={ExternalLink}
                                className="text-2xs py-1 px-2.5 shadow-2xs"
                              >
                                View Dashboard
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: GRIEVANCES OVERSIGHT */}
        {!isLoading && activeTab === 'complaints' && (
          <div className="space-y-4">
            {/* Search & Filters */}
            <div className="bg-white dark:bg-[#122428] rounded-2xl border border-[#224248]/15 dark:border-[#325E6A]/40 p-4 shadow-subtle flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#325E6A] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search complaints by ID, title, keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/40 rounded-xl text-slate-800 dark:text-[#d7eff1] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4]"
                />
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {/* Department filter */}
                <select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="text-xs bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/40 rounded-xl px-2.5 py-1.5 text-slate-700 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4]"
                >
                  <option value="ALL">All Departments</option>
                  {departments.map((d) => (
                    <option key={d._id} value={d._id}>
                      {d.name}
                    </option>
                  ))}
                </select>

                {/* Status buttons */}
                <div className="inline-flex p-1 bg-slate-100 dark:bg-[#0e1d20] rounded-xl">
                  {['ALL', 'Submitted', 'Under Review', 'In Progress', 'Resolved', 'Rejected'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`text-2xs sm:text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors ${
                        statusFilter === st
                          ? 'bg-[#224248] text-white shadow-2xs'
                          : 'text-[#325E6A] dark:text-slate-300 hover:text-[#224248]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Complaints List */}
            {filteredComplaints.length === 0 ? (
              <EmptyState
                icon={Inbox}
                title="No Grievances Found"
                description={
                  searchQuery || statusFilter !== 'ALL' || departmentFilter !== 'ALL'
                    ? 'No complaints match your active filters.'
                    : 'No anonymous grievances have been submitted to this institute yet.'
                }
              />
            ) : (
              <div className="bg-white dark:bg-[#122428] rounded-2xl border border-[#224248]/15 dark:border-[#325E6A]/40 overflow-hidden shadow-subtle">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-[#0e1d20] border-b border-slate-200/80 dark:border-[#325E6A]/40 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-2xs">
                        <th className="py-3 px-4">Tracking ID</th>
                        <th className="py-3 px-4">Department</th>
                        <th className="py-3 px-4">Title</th>
                        <th className="py-3 px-4">Assigned Coordinator</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Submitted At</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-[#325E6A]/30 text-slate-700 dark:text-[#d7eff1]">
                      {filteredComplaints.map((item) => {
                        const deptName = item.pageId?.name || 'General';
                        const coord = item.coordinatorId;
                        const isUnassigned = item.isUnassigned || !coord;

                        return (
                          <tr key={item._id || item.complaintId} className="hover:bg-slate-50/50 dark:hover:bg-[#18343b]/40 transition-colors">
                            <td className="py-3 px-4 font-mono font-bold text-[#224248] dark:text-[#44A1A4]">
                              {item.complaintId}
                            </td>
                            <td className="py-3 px-4 font-medium text-slate-600 dark:text-slate-300">
                              {deptName}
                            </td>
                            <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-100 max-w-xs truncate">
                              {item.title}
                            </td>
                            <td className="py-3 px-4">
                              {isUnassigned ? (
                                <button
                                  type="button"
                                  onClick={() => setAssigningComplaint(item)}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-2xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 hover:bg-amber-200 transition-colors"
                                  title="Click to assign coordinator"
                                >
                                  <AlertTriangle className="w-3 h-3 text-amber-600" />
                                  <span>Unassigned (Click to Assign)</span>
                                </button>
                              ) : (
                                <div className="text-xs">
                                  <div className="font-semibold text-slate-700 dark:text-slate-300">{coord.name}</div>
                                  <div className="text-2xs text-slate-400 font-mono">{coord.employeeId}</div>
                                </div>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              <StatusBadge status={item.status} size="sm" />
                            </td>
                            <td className="py-3 px-4 text-slate-400 text-2xs">
                              {formatDateTime(item.createdAt)}
                            </td>
                            <td className="py-3 px-4 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setSelectedComplaint(item)}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-[#44A1A4] hover:bg-slate-100 dark:hover:bg-[#18343b] transition-colors"
                                  title="View Details"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setAssigningComplaint(item)}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-[#224248] hover:bg-slate-100 dark:hover:bg-[#18343b] transition-colors"
                                  title="Reassign Coordinator"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Modal: Add Department */}
        <Modal
          isOpen={isDeptModalOpen}
          onClose={() => !isCreatingDept && setIsDeptModalOpen(false)}
          title="Create New Department"
          subtitle={`Configure a department under ${org?.name || 'Your Institute'}`}
          maxWidth="max-w-md"
          showCloseButton={!isCreatingDept}
        >
          <form onSubmit={handleCreateDepartment} className="space-y-4 text-left">
            <div className="space-y-1.5">
              <label
                htmlFor="deptName"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
              >
                Department / Category Name <span className="text-[#FF9A00]">*</span>
              </label>
              <input
                id="deptName"
                type="text"
                required
                placeholder="e.g. Hostel & Mess, Academic & Exam, Anti-Ragging"
                value={deptName}
                onChange={(e) => setDeptName(e.target.value)}
                disabled={isCreatingDept}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4]"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-[#325E6A]/30">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsDeptModalOpen(false)}
                disabled={isCreatingDept}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="accent"
                size="sm"
                isLoading={isCreatingDept}
              >
                {isCreatingDept ? 'Creating...' : 'Create Department'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal: Add Coordinator Account */}
        <Modal
          isOpen={isCoordModalOpen}
          onClose={() => !isCreatingCoord && setIsCoordModalOpen(false)}
          title="Add Coordinator Account"
          subtitle="Assign an official coordinator with an Employee ID and departmental assignment"
          maxWidth="max-w-lg"
          showCloseButton={!isCreatingCoord}
        >
          <form onSubmit={handleCreateCoordinator} className="space-y-4 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300">
                  Coordinator Full Name <span className="text-[#FF9A00]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Rajesh Kumar"
                  value={coordForm.name}
                  onChange={(e) => setCoordForm({ ...coordForm, name: e.target.value })}
                  disabled={isCreatingCoord}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300">
                  Employee ID (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Auto-generated if empty"
                  value={coordForm.employeeId}
                  onChange={(e) => setCoordForm({ ...coordForm, employeeId: e.target.value })}
                  disabled={isCreatingCoord}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4] font-mono"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300">
                Official Email Address <span className="text-[#FF9A00]">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="coordinator@college.edu"
                value={coordForm.email}
                onChange={(e) => setCoordForm({ ...coordForm, email: e.target.value })}
                disabled={isCreatingCoord}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4]"
              />
              <p className="text-2xs text-[#325E6A] dark:text-slate-400">
                An invitation email with activation instructions will be dispatched to this official address.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300">
                Assigned Department <span className="text-[#FF9A00]">*</span>
              </label>
              <select
                required
                value={coordForm.pageId}
                onChange={(e) => setCoordForm({ ...coordForm, pageId: e.target.value })}
                disabled={isCreatingCoord}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4]"
              >
                <option value="" disabled>Select Department</option>
                {departments.map((dept) => (
                  <option key={dept._id} value={dept._id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300">
                  Initial Password (Optional)
                </label>
                <input
                  type="password"
                  placeholder="Set or leave for activation link"
                  value={coordForm.password}
                  onChange={(e) => setCoordForm({ ...coordForm, password: e.target.value })}
                  disabled={isCreatingCoord}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300">
                  Designation
                </label>
                <input
                  type="text"
                  placeholder="e.g. Professor & Head"
                  value={coordForm.designation}
                  onChange={(e) => setCoordForm({ ...coordForm, designation: e.target.value })}
                  disabled={isCreatingCoord}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-[#325E6A]/30">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsCoordModalOpen(false)}
                disabled={isCreatingCoord}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                isLoading={isCreatingCoord}
                className="dark:bg-[#1c3c43]"
              >
                {isCreatingCoord ? 'Creating...' : 'Register Coordinator'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal: Authorized Inspection of Individual Coordinator Dashboard */}
        <Modal
          isOpen={!!inspectCoord}
          onClose={() => setInspectCoord(null)}
          title={`Coordinator Dashboard: ${inspectCoord?.name || ''}`}
          subtitle={`Employee ID: ${inspectCoord?.employeeId || 'N/A'} • ${inspectCoord?.email || ''}`}
          maxWidth="max-w-4xl"
        >
          <div className="space-y-6 text-left">
            {isLoadingInspect ? (
              <LoadingSkeleton variant="card" count={2} />
            ) : inspectData ? (
              <>
                {/* Coordinator Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 bg-slate-50 dark:bg-[#0e1d20] rounded-xl border border-slate-200 dark:border-[#325E6A]/40 text-center">
                    <span className="text-2xs uppercase tracking-wider text-slate-500 font-semibold block">Assigned Total</span>
                    <span className="text-xl font-extrabold text-[#224248] dark:text-[#d7eff1]">{inspectData.statistics?.total || 0}</span>
                  </div>
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-800 text-center">
                    <span className="text-2xs uppercase tracking-wider text-amber-700 dark:text-amber-300 font-semibold block">Pending</span>
                    <span className="text-xl font-extrabold text-amber-800 dark:text-amber-200">{inspectData.statistics?.pending || 0}</span>
                  </div>
                  <div className="p-3 bg-teal-50 dark:bg-teal-950/40 rounded-xl border border-teal-200 dark:border-teal-800 text-center">
                    <span className="text-2xs uppercase tracking-wider text-teal-700 dark:text-teal-300 font-semibold block">In Progress</span>
                    <span className="text-xl font-extrabold text-teal-800 dark:text-teal-200">{inspectData.statistics?.inProgress || 0}</span>
                  </div>
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800 text-center">
                    <span className="text-2xs uppercase tracking-wider text-emerald-700 dark:text-emerald-300 font-semibold block">Resolved</span>
                    <span className="text-xl font-extrabold text-emerald-800 dark:text-emerald-200">{inspectData.statistics?.resolved || 0}</span>
                  </div>
                </div>

                {/* Assigned Complaints Table */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Complaints Handled by this Coordinator ({inspectData.complaints?.length || 0})
                  </h4>

                  {(!inspectData.complaints || inspectData.complaints.length === 0) ? (
                    <p className="text-xs text-slate-400 p-4 text-center bg-slate-50 dark:bg-[#0e1d20] rounded-xl border border-dashed border-slate-200 dark:border-[#325E6A]/40">
                      No complaints currently assigned to this coordinator.
                    </p>
                  ) : (
                    <div className="rounded-xl border border-slate-200 dark:border-[#325E6A]/40 overflow-hidden">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-[#0e1d20] border-b border-slate-200/80 dark:border-[#325E6A]/40 text-slate-500 uppercase tracking-wider text-2xs">
                            <th className="py-2.5 px-3">Tracking ID</th>
                            <th className="py-2.5 px-3">Title</th>
                            <th className="py-2.5 px-3">Status</th>
                            <th className="py-2.5 px-3">Date</th>
                            <th className="py-2.5 px-3 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-[#325E6A]/30">
                          {inspectData.complaints.map((c) => (
                            <tr key={c._id} className="hover:bg-slate-50/50 dark:hover:bg-[#18343b]/40">
                              <td className="py-2.5 px-3 font-mono font-bold text-[#224248] dark:text-[#44A1A4]">
                                {c.complaintId}
                              </td>
                              <td className="py-2.5 px-3 font-medium text-slate-800 dark:text-slate-200 max-w-xs truncate">
                                {c.title}
                              </td>
                              <td className="py-2.5 px-3">
                                <StatusBadge status={c.status} size="sm" />
                              </td>
                              <td className="py-2.5 px-3 text-slate-400 text-2xs">
                                {formatDateTime(c.createdAt)}
                              </td>
                              <td className="py-2.5 px-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => setSelectedComplaint(c)}
                                  className="text-xs text-[#44A1A4] font-semibold hover:underline"
                                >
                                  Inspect
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <p className="text-xs text-rose-600">Failed to load coordinator data.</p>
            )}

            <div className="flex justify-end pt-2 border-t border-slate-100 dark:border-[#325E6A]/30">
              <Button variant="outline" size="sm" onClick={() => setInspectCoord(null)}>
                Close
              </Button>
            </div>
          </div>
        </Modal>

        {/* Modal: Assign / Reassign Coordinator */}
        <Modal
          isOpen={!!assigningComplaint}
          onClose={() => !isAssigning && setAssigningComplaint(null)}
          title="Assign Coordinator to Grievance"
          subtitle={`Complaint ID: ${assigningComplaint?.complaintId || ''}`}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleAssignCoordinatorSubmit} className="space-y-4 text-left">
            <div className="p-3 bg-slate-50 dark:bg-[#0e1d20] rounded-xl border border-slate-200 dark:border-[#325E6A]/30 text-xs space-y-1">
              <span className="font-semibold text-slate-800 dark:text-slate-200 block">Title: {assigningComplaint?.title}</span>
              <span className="text-slate-500 dark:text-slate-400 block">Department: {assigningComplaint?.pageId?.name || 'General'}</span>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300">
                Select Coordinator <span className="text-[#FF9A00]">*</span>
              </label>
              <select
                required
                value={selectedCoordForAssign}
                onChange={(e) => setSelectedCoordForAssign(e.target.value)}
                disabled={isAssigning}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4]"
              >
                <option value="" disabled>— Select Coordinator —</option>
                {coordinators.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name} ({c.employeeId}) — {c.email}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAssigningComplaint(null)}
                disabled={isAssigning}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="accent"
                size="sm"
                isLoading={isAssigning}
              >
                {isAssigning ? 'Assigning...' : 'Confirm Assignment'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal: Delete Department Confirmation */}
        <Modal
          isOpen={isDeleteModalOpen}
          onClose={() => !isDeletingDept && setIsDeleteModalOpen(false)}
          title="Delete Department"
          subtitle="Are you sure you want to remove this department category?"
          maxWidth="max-w-md"
        >
          <div className="space-y-4 text-left">
            <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
              <span>
                Department: <strong>{deptToDelete?.name}</strong> will be removed from submission dropdowns.
              </span>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsDeleteModalOpen(false)}
                disabled={isDeletingDept}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={handleConfirmDeleteDept}
                isLoading={isDeletingDept}
                className="bg-rose-600 hover:bg-rose-700 text-white"
              >
                Delete
              </Button>
            </div>
          </div>
        </Modal>

        {/* Modal: View Complaint Details */}
        {selectedComplaint && (
          <ComplaintDetailModal
            complaint={selectedComplaint}
            isOpen={!!selectedComplaint}
            onClose={() => setSelectedComplaint(null)}
            pageName={selectedComplaint.pageId?.name}
          />
        )}

      </div>
    </PageContainer>
  );
}
