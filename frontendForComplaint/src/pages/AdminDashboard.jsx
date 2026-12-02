import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { organizationService } from '../services/organizationService';
import PageContainer from '../components/layout/PageContainer';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import EmptyState from '../components/common/EmptyState';
import {
  Building2,
  PlusCircle,
  FolderPlus,
  Mail,
  Folder,
  LogOut,
  School,
  Layers,
  ChevronRight,
  AlertCircle,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const toast = useToast();

  const [organizations, setOrganizations] = useState([]);
  const [pagesByOrg, setPagesByOrg] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal states: Create Organization
  const [isOrgModalOpen, setIsOrgModalOpen] = useState(false);
  const [newOrgName, setNewOrgName] = useState('');
  const [newOrgDescription, setNewOrgDescription] = useState('');
  const [isCreatingOrg, setIsCreatingOrg] = useState(false);

  // Modal states: Create Page / Department
  const [isPageModalOpen, setIsPageModalOpen] = useState(false);
  const [selectedOrgForPage, setSelectedOrgForPage] = useState(null);
  const [newPageName, setNewPageName] = useState('');
  const [newCoordinatorEmail, setNewCoordinatorEmail] = useState('');
  const [isCreatingPage, setIsCreatingPage] = useState(false);

  // Modal states: Delete Page / Department
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [pageToDelete, setPageToDelete] = useState(null);
  const [isDeletingPage, setIsDeletingPage] = useState(false);

  // Fetch all organizations and their pages
  const fetchAdminData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const orgs = await organizationService.getOrganizations();
      const orgList = Array.isArray(orgs) ? orgs : (orgs?.organizations || []);
      setOrganizations(orgList);

      const pagesMap = {};
      await Promise.all(
        orgList.map(async (org) => {
          const orgId = org._id || org.organizationId || org.id;
          try {
            const pages = await organizationService.getPages(orgId);
            pagesMap[orgId] = Array.isArray(pages) ? pages : (pages?.pages || []);
          } catch {
            pagesMap[orgId] = [];
          }
        })
      );
      setPagesByOrg(pagesMap);
    } catch (err) {
      setError(err.message || 'Failed to load registered organizations.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdminData();
  }, [fetchAdminData]);

  // Handle Create Organization (Institute)
  const handleCreateOrg = async (e) => {
    e.preventDefault();
    if (!newOrgName.trim()) {
      toast.error('Please provide an institute / college name.');
      return;
    }

    setIsCreatingOrg(true);
    try {
      await organizationService.createOrganization({
        name: newOrgName.trim(),
        description: newOrgDescription.trim(),
      });
      toast.success(`Institute "${newOrgName.trim()}" registered successfully!`);
      setNewOrgName('');
      setNewOrgDescription('');
      setIsOrgModalOpen(false);
      fetchAdminData();
    } catch (err) {
      toast.error(err.message || 'Failed to register college / institute.');
    } finally {
      setIsCreatingOrg(false);
    }
  };

  // Handle Create Page / Department
  const handleCreatePage = async (e) => {
    e.preventDefault();
    if (!selectedOrgForPage) return;
    if (!newPageName.trim() || !newCoordinatorEmail.trim()) {
      toast.error('Please enter both the department name and coordinator email.');
      return;
    }

    const orgId = selectedOrgForPage._id || selectedOrgForPage.organizationId || selectedOrgForPage.id;
    setIsCreatingPage(true);
    try {
      await organizationService.createPage({
        organizationId: orgId,
        name: newPageName.trim(),
        coordinatorEmail: newCoordinatorEmail.trim().toLowerCase(),
      });
      toast.success(`Department "${newPageName.trim()}" added to ${selectedOrgForPage.name}!`);
      setNewPageName('');
      setNewCoordinatorEmail('');
      setIsPageModalOpen(false);
      fetchAdminData();
    } catch (err) {
      toast.error(err.message || 'Failed to create department page.');
    } finally {
      setIsCreatingPage(false);
    }
  };

  // Handle Delete Page / Department
  const handleDeletePageClick = (page) => {
    setPageToDelete(page);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDeletePage = async () => {
    if (!pageToDelete) return;
    const pageId = pageToDelete._id || pageToDelete.pageId || pageToDelete.id;
    setIsDeletingPage(true);
    try {
      await organizationService.deletePage(pageId);
      toast.success(`Department "${pageToDelete.name || 'Department'}" deleted successfully!`);
      setIsDeleteModalOpen(false);
      setPageToDelete(null);
      fetchAdminData();
    } catch (err) {
      toast.error(err.message || 'Failed to delete department page.');
    } finally {
      setIsDeletingPage(false);
    }
  };

  return (
    <PageContainer maxWidth="max-w-7xl">
      <div className="space-y-8">
        
        {/* Admin Header Banner */}
        <div className="bg-white rounded-2xl border border-[#224248]/15 p-6 shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#224248] text-white flex items-center justify-center shadow-xs">
              <Building2 className="w-6 h-6 text-[#44A1A4]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#224248]">
                  {admin?.name || 'Administrator Portal'}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#d7eff1] text-[#224248] border border-[#44A1A4]/30">
                  Admin Access
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#325E6A] font-medium mt-0.5">
                {admin?.email || 'admin@organization.edu'} • Manage registered colleges & grievance departments
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-end md:self-center">
            <Button
              variant="accent"
              size="sm"
              onClick={() => setIsOrgModalOpen(true)}
              leftIcon={PlusCircle}
              className="text-xs shadow-sm"
            >
              Register New Institute
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              leftIcon={LogOut}
              className="text-xs text-rose-600 border-rose-200 hover:bg-rose-50"
            >
              Sign Out
            </Button>
          </div>
        </div>

        {/* Multi-Institute Badge / Info Note */}
        <div className="p-4 bg-gradient-to-r from-[#224248] to-[#325E6A] text-white rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#44A1A4]">
              <School className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">
                Multi-Institute Management
              </h3>
              <p className="text-xs text-slate-200">
                You can register multiple colleges/institutes under this single admin account and assign dedicated department coordinators for each.
              </p>
            </div>
          </div>
          <div className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white/10 text-[#FF9A00] self-start sm:self-center whitespace-nowrap border border-white/10">
            {organizations.length} {organizations.length === 1 ? 'Institute' : 'Institutes'} Registered
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-3 text-rose-800 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="space-y-6">
            <LoadingSkeleton variant="card" count={2} />
          </div>
        )}

        {/* List of Registered Institutes */}
        {!isLoading && (
          <div className="space-y-6">
            {organizations.length === 0 ? (
              <EmptyState
                icon={Building2}
                title="No Institutes Registered Yet"
                description="Click the button below to register your first college or institute."
                actionLabel="Register New Institute"
                onAction={() => setIsOrgModalOpen(true)}
              />
            ) : (
              organizations.map((org) => {
                const orgId = org._id || org.organizationId || org.id;
                const orgPages = pagesByOrg[orgId] || [];

                return (
                  <Card
                    key={orgId}
                    padding="default"
                    className="bg-white border-[#224248]/15 space-y-5"
                  >
                    {/* Institute Title Bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                      <div className="flex items-start sm:items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#d7eff1] text-[#224248] flex items-center justify-center flex-shrink-0">
                          <School className="w-5 h-5 text-[#224248]" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-[#224248]">
                            {org.name || org.organizationName || 'Unnamed Institute'}
                          </h3>
                          {org.description && (
                            <p className="text-xs text-[#325E6A] mt-0.5">
                              {org.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setSelectedOrgForPage(org);
                            setIsPageModalOpen(true);
                          }}
                          leftIcon={FolderPlus}
                          className="text-xs"
                        >
                          Add Department Page
                        </Button>
                      </div>
                    </div>

                    {/* Department Pages List under this Institute */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#325E6A] flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-[#44A1A4]" />
                          Department / Category Pages ({orgPages.length})
                        </span>
                      </div>

                      {orgPages.length === 0 ? (
                        <div className="p-6 bg-slate-50 rounded-xl border border-dashed border-[#224248]/20 text-center space-y-2">
                          <p className="text-xs text-[#325E6A]">
                            No department categories configured for this institute yet.
                          </p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedOrgForPage(org);
                              setIsPageModalOpen(true);
                            }}
                            className="text-xs text-[#224248] font-bold hover:bg-[#d7eff1]"
                          >
                            + Add First Department (e.g. Academic Issues, Hostel, etc.)
                          </Button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {orgPages.map((page) => {
                            const pageId = page._id || page.pageId || page.id;
                            const name = page.name || page.pageName;
                            const coordinatorEmail = page.coordinatorEmail;

                            return (
                              <div
                                key={pageId}
                                className="p-3.5 bg-slate-50 rounded-xl border border-[#224248]/10 flex flex-col justify-between space-y-2 hover:bg-[#d7eff1]/40 transition-colors"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <Folder className="w-4 h-4 text-[#325E6A] flex-shrink-0" />
                                    <h4 className="text-xs font-bold text-[#224248] truncate max-w-[150px]">
                                      {name}
                                    </h4>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-[#44A1A4] flex-shrink-0" title="Active Page" />
                                    <button
                                      type="button"
                                      onClick={() => handleDeletePageClick(page)}
                                      title="Delete department"
                                      className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>

                                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-2xs">
                                  <div className="flex items-center gap-1 text-[#325E6A] truncate max-w-[150px]" title={coordinatorEmail}>
                                    <Mail className="w-3 h-3 text-[#44A1A4] flex-shrink-0" />
                                    <span className="truncate">{coordinatorEmail}</span>
                                  </div>

                                  {coordinatorEmail && (
                                    <Link
                                      to={`/coordinator/${encodeURIComponent(coordinatorEmail)}`}
                                      className="text-[#224248] hover:text-[#325E6A] font-bold flex items-center gap-0.5 hover:underline"
                                      title="View Coordinator Dashboard"
                                    >
                                      <span>Portal</span>
                                      <ChevronRight className="w-3 h-3 text-[#44A1A4]" />
                                    </Link>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </Card>
                );
              })
            )}
          </div>
        )}

        {/* Modal: Register New College / Institute */}
        <Modal
          isOpen={isOrgModalOpen}
          onClose={() => !isCreatingOrg && setIsOrgModalOpen(false)}
          title="Register New College / Institute"
          subtitle="One admin can register and manage multiple colleges or institutions."
          maxWidth="max-w-lg"
          showCloseButton={!isCreatingOrg}
        >
          <form onSubmit={handleCreateOrg} className="space-y-4 text-left">
            <div className="space-y-1.5">
              <label
                htmlFor="modalOrgName"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A]"
              >
                Institute / College Full Name <span className="text-[#FF9A00]">*</span>
              </label>
              <input
                id="modalOrgName"
                type="text"
                required
                placeholder="e.g. Allenhouse Institute of Technology"
                value={newOrgName}
                onChange={(e) => setNewOrgName(e.target.value)}
                disabled={isCreatingOrg}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="modalOrgDescription"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A]"
              >
                Description / Campus Location (Optional)
              </label>
              <textarea
                id="modalOrgDescription"
                rows={3}
                placeholder="e.g. Main Campus, Engineering & Management Campus"
                value={newOrgDescription}
                onChange={(e) => setNewOrgDescription(e.target.value)}
                disabled={isCreatingOrg}
                className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsOrgModalOpen(false)}
                disabled={isCreatingOrg}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                isLoading={isCreatingOrg}
              >
                {isCreatingOrg ? 'Registering...' : 'Register Institute'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal: Add Department / Page */}
        <Modal
          isOpen={isPageModalOpen}
          onClose={() => !isCreatingPage && setIsPageModalOpen(false)}
          title="Add Department / Issue Category"
          subtitle={`Assigning category for: ${selectedOrgForPage?.name || 'Selected Institute'}`}
          maxWidth="max-w-lg"
          showCloseButton={!isCreatingPage}
        >
          <form onSubmit={handleCreatePage} className="space-y-4 text-left">
            <div className="space-y-1.5">
              <label
                htmlFor="modalPageName"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A]"
              >
                Department / Page Name <span className="text-[#FF9A00]">*</span>
              </label>
              <input
                id="modalPageName"
                type="text"
                required
                placeholder="e.g. Girls Issues, Hostel Issues, Academic Issues"
                value={newPageName}
                onChange={(e) => setNewPageName(e.target.value)}
                disabled={isCreatingPage}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="modalCoordinatorEmail"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A]"
              >
                Assigned Coordinator Email <span className="text-[#FF9A00]">*</span>
              </label>
              <input
                id="modalCoordinatorEmail"
                type="email"
                required
                placeholder="e.g. coordinator@college.edu"
                value={newCoordinatorEmail}
                onChange={(e) => setNewCoordinatorEmail(e.target.value)}
                disabled={isCreatingPage}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white"
              />
              <p className="text-2xs text-[#325E6A]">
                All anonymous grievances submitted under this category will be automatically routed to this email.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsPageModalOpen(false)}
                disabled={isCreatingPage}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                isLoading={isCreatingPage}
              >
                {isCreatingPage ? 'Creating...' : 'Save Department Page'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal: Delete Department Confirmation */}
        <Modal
          isOpen={isDeleteModalOpen}
          onClose={() => !isDeletingPage && setIsDeleteModalOpen(false)}
          title="Delete Department"
          subtitle="Remove this department / category page from the institute."
          maxWidth="max-w-md"
          showCloseButton={!isDeletingPage}
        >
          <div className="space-y-4 text-left">
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Are you sure you want to delete this department?</p>
                <p className="mt-1 text-rose-700">
                  Department: <strong className="font-bold">{pageToDelete?.name || pageToDelete?.pageName}</strong>
                </p>
                {pageToDelete?.coordinatorEmail && (
                  <p className="mt-0.5 text-rose-600 text-2xs">
                    Assigned coordinator: {pageToDelete.coordinatorEmail}
                  </p>
                )}
              </div>
            </div>

            <p className="text-xs text-slate-600">
              This action will remove the department page from grievance submission dropdowns. This action cannot be undone.
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsDeleteModalOpen(false)}
                disabled={isDeletingPage}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={handleConfirmDeletePage}
                isLoading={isDeletingPage}
                className="bg-rose-600 hover:bg-rose-700 text-white border-rose-600"
              >
                {isDeletingPage ? 'Deleting...' : 'Delete Department'}
              </Button>
            </div>
          </div>
        </Modal>

      </div>
    </PageContainer>
  );
}
