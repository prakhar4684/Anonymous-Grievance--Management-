import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useComplaints } from '../hooks/useComplaints';
import PageContainer from '../components/layout/PageContainer';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import FileUploader from '../components/complaint/FileUploader';
import {
  Building2,
  FolderTree,
  FileText,
  Send,
  Lock,
  AlertCircle,
} from 'lucide-react';

export default function SubmitComplaint() {
  const navigate = useNavigate();

  const {
    organizations,
    pages,
    selectedOrgId,
    setSelectedOrgId,
    selectedPageId,
    setSelectedPageId,
    title,
    setTitle,
    description,
    setDescription,
    attachments,
    addAttachments,
    removeAttachment,
    isLoadingOrgs,
    isLoadingPages,
    isSubmitting,
    uploadProgress,
    error,
    submitComplaint,
  } = useComplaints();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submitComplaint();
    if (result) {
      const complaintId =
        result.complaintId ||
        result.complaint?.complaintId ||
        result._id ||
        result.complaint?._id ||
        'CMP-NEW';
      const status = result.status || result.complaint?.status || 'Pending';

      navigate('/complaint/success', {
        state: {
          complaintId,
          status,
          title,
          submittedAt: new Date().toISOString(),
        },
      });
    }
  };

  return (
    <PageContainer
      maxWidth="max-w-3xl"
      badge={
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#d7eff1] dark:bg-[#18343b] text-[#224248] dark:text-[#d7eff1] rounded-full text-xs font-semibold border border-[#44A1A4]/30">
          <Lock className="w-3.5 h-3.5 text-[#FF9A00]" /> 100% Anonymous & Untracked
        </div>
      }
      title="Submit an Anonymous Complaint"
      subtitle="Raise your concern safely. Your identity, email, and IP address are never requested or stored."
    >
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Section 1: Organization & Page Routing */}
        <Card padding="default" className="space-y-6 bg-white dark:bg-[#122428] border-[#224248]/15 dark:border-[#325E6A]/40">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-[#325E6A]/30">
            <Building2 className="w-5 h-5 text-[#224248] dark:text-[#44A1A4]" />
            <h2 className="text-base font-bold text-[#224248] dark:text-[#d7eff1]">
              1. Organization & Department
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Organization Selector */}
            <div className="space-y-2">
              <label
                htmlFor="organizationSelect"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
              >
                Organization / College <span className="text-[#FF9A00]">*</span>
              </label>
              <select
                id="organizationSelect"
                name="organizationId"
                required
                value={selectedOrgId}
                onChange={(e) => setSelectedOrgId(e.target.value)}
                disabled={isLoadingOrgs || isSubmitting}
                className="w-full text-sm rounded-xl border border-slate-200 dark:border-[#325E6A]/50 bg-white dark:bg-[#0e1d20] py-2.5 px-3 text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:border-[#224248] shadow-2xs transition-all disabled:bg-slate-50 dark:disabled:bg-[#18343b]"
              >
                <option value="" disabled>
                  {isLoadingOrgs
                    ? 'Loading organizations...'
                    : organizations.length === 0
                    ? '— No registered institutes found —'
                    : '— Select Organization —'}
                </option>
                {organizations.map((org) => {
                  const id = org._id || org.organizationId || org.id;
                  return (
                    <option key={id} value={id}>
                      {org.name || org.organizationName || `Organization ${id}`}
                    </option>
                  );
                })}
              </select>
              {organizations.length === 0 && !isLoadingOrgs && (
                <p className="text-2xs text-amber-600 dark:text-amber-400 mt-1">
                  No colleges found in database. You can register institutes from the Admin Portal.
                </p>
              )}
            </div>

            {/* Department / Page Selector */}
            <div className="space-y-2">
              <label
                htmlFor="pageSelect"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
              >
                Department / Issue Category <span className="text-[#FF9A00]">*</span>
              </label>
              <select
                id="pageSelect"
                name="pageId"
                required
                value={selectedPageId}
                onChange={(e) => setSelectedPageId(e.target.value)}
                disabled={!selectedOrgId || isLoadingPages || isSubmitting}
                className="w-full text-sm rounded-xl border border-slate-200 dark:border-[#325E6A]/50 bg-white dark:bg-[#0e1d20] py-2.5 px-3 text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:border-[#224248] shadow-2xs transition-all disabled:bg-slate-50 dark:disabled:bg-[#18343b] disabled:text-slate-400"
              >
                <option value="" disabled>
                  {!selectedOrgId
                    ? 'Select an organization first'
                    : isLoadingPages
                    ? 'Loading pages...'
                    : '— Select Department Page —'}
                </option>
                {pages.map((p) => {
                  const id = p._id || p.pageId || p.id;
                  return (
                    <option key={id} value={id}>
                      {p.name || p.pageName}
                    </option>
                  );
                })}
              </select>
              <p className="text-2xs text-[#325E6A] dark:text-slate-400">
                Grievance will be routed directly to this category's coordinator.
              </p>
            </div>
          </div>
        </Card>

        {/* Section 2: Complaint Information */}
        <Card padding="default" className="space-y-6 bg-white dark:bg-[#122428] border-[#224248]/15 dark:border-[#325E6A]/40">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-[#325E6A]/30">
            <FileText className="w-5 h-5 text-[#224248] dark:text-[#44A1A4]" />
            <h2 className="text-base font-bold text-[#224248] dark:text-[#d7eff1]">
              2. Complaint Details
            </h2>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <label
              htmlFor="complaintTitle"
              className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
            >
              Complaint Title / Subject <span className="text-[#FF9A00]">*</span>
            </label>
            <input
              id="complaintTitle"
              type="text"
              name="title"
              required
              maxLength={120}
              placeholder="e.g. Broken laboratory equipment in Room 304"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isSubmitting}
              className="w-full text-sm rounded-xl border border-slate-200 dark:border-[#325E6A]/50 bg-white dark:bg-[#0e1d20] py-2.5 px-3 text-slate-800 dark:text-[#d7eff1] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:border-[#224248] shadow-2xs transition-all disabled:bg-slate-50 dark:disabled:bg-[#18343b]"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="complaintDescription"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
              >
                Detailed Description <span className="text-[#FF9A00]">*</span>
              </label>
              <span className="text-2xs text-slate-400">
                {description.length} characters
              </span>
            </div>
            <textarea
              id="complaintDescription"
              name="description"
              required
              rows={6}
              placeholder="Provide complete facts, dates, context, and any specific incident details. Do not include your personal name if you want complete confidentiality."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSubmitting}
              className="w-full text-sm rounded-xl border border-slate-200 dark:border-[#325E6A]/50 bg-white dark:bg-[#0e1d20] p-3 text-slate-800 dark:text-[#d7eff1] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:border-[#224248] shadow-2xs transition-all disabled:bg-slate-50 dark:disabled:bg-[#18343b] leading-relaxed"
            />
          </div>
        </Card>

        {/* Section 3: Attachments (Multi-media) */}
        <Card padding="default" className="space-y-6 bg-white dark:bg-[#122428] border-[#224248]/15 dark:border-[#325E6A]/40">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#325E6A]/30">
            <div className="flex items-center gap-2.5">
              <FolderTree className="w-5 h-5 text-[#224248] dark:text-[#44A1A4]" />
              <h2 className="text-base font-bold text-[#224248] dark:text-[#d7eff1]">
                3. Media & Evidence Attachments
              </h2>
            </div>
            <span className="text-2xs text-slate-400 font-medium">Optional</span>
          </div>

          <FileUploader
            files={attachments}
            onFilesAdded={addAttachments}
            onFileRemoved={removeAttachment}
            uploadProgress={uploadProgress}
            isSubmitting={isSubmitting}
          />
        </Card>

        {/* Error Alert */}
        {error && (
          <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-2xl flex items-start gap-3 text-rose-800 dark:text-rose-200 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
            <div>
              <p className="font-semibold">Submission Failed</p>
              <p className="text-xs text-rose-700 dark:text-rose-300 mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Privacy Notice Banner */}
        <div className="p-4 bg-gradient-to-r from-[#224248] to-[#325E6A] text-white rounded-2xl flex items-start gap-3 shadow-sm">
          <Lock className="w-5 h-5 text-[#44A1A4] flex-shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed space-y-1">
            <p className="font-semibold text-slate-100">
              Anonymous Submission Guarantee
            </p>
            <p className="text-slate-200">
              Your submission will be immediately dispatched to the coordinator's inbox with your attached files. No student identity or tracking footprint is ever saved or shared.
            </p>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
          <Button
            type="submit"
            size="lg"
            variant="accent"
            isLoading={isSubmitting}
            leftIcon={Send}
            className="w-full sm:w-auto shadow-md"
          >
            {isSubmitting ? 'Submitting Grievance...' : 'Submit Anonymous Complaint'}
          </Button>
        </div>
      </form>
    </PageContainer>
  );
}
