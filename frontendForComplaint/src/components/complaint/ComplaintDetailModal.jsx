import React from 'react';
import Modal from '../common/Modal';
import StatusBadge from '../common/StatusBadge';
import StatusDropdown from './StatusDropdown';
import FilePreview from './FilePreview';
import { formatDateTime, formatRelativeTime } from '../../utils/formatDate';
import { ShieldCheck, Calendar, Folder, FileQuestion } from 'lucide-react';

export default function ComplaintDetailModal({
  complaint,
  isOpen,
  onClose,
  onStatusChange,
  pageName,
}) {
  if (!complaint) return null;

  const id = complaint.complaintId || complaint._id;
  const attachments = Array.isArray(complaint.attachments) ? complaint.attachments : [];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Complaint Details"
      subtitle={`Reference ID: ${id}`}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-6 text-left">
        {/* Header Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200/80">
          <div className="flex items-center gap-3">
            <StatusBadge status={complaint.status} size="md" />
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <Calendar className="w-3.5 h-3.5" />
              <span>Created {formatDateTime(complaint.createdAt)}</span>
            </div>
          </div>

          {onStatusChange && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">Change:</span>
              <StatusDropdown
                complaintId={id}
                currentStatus={complaint.status}
                onStatusChange={onStatusChange}
                variant="dropdown"
              />
            </div>
          )}
        </div>

        {/* Department / Category Tag */}
        {pageName && (
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg w-fit">
            <Folder className="w-4 h-4 text-slate-500" />
            <span>Category / Department: {pageName}</span>
          </div>
        )}

        {/* Title */}
        <div>
          <h3 className="text-xl font-bold text-slate-900 leading-snug">
            {complaint.title}
          </h3>
        </div>

        {/* Description Body */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Concern Description
          </h4>
          <div className="p-4 bg-white dark:bg-[#0e1d20] rounded-xl border border-slate-200 dark:border-[#325E6A]/40 text-sm text-slate-700 dark:text-[#d7eff1] leading-relaxed whitespace-pre-wrap">
            {complaint.description}
          </div>
        </div>

        {/* Rejection Reason (If Rejected) */}
        {complaint.rejectionReason && (
          <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 rounded-xl border border-rose-200 dark:border-rose-800 text-xs">
            <span className="font-bold text-rose-700 dark:text-rose-300 block mb-1">
              Rejection Reason:
            </span>
            <p className="text-rose-800 dark:text-rose-200">{complaint.rejectionReason}</p>
          </div>
        )}

        {/* Internal Remarks (If Any) */}
        {complaint.internalRemarks && (
          <div className="p-3.5 bg-slate-50 dark:bg-[#0e1d20] rounded-xl border border-slate-200 dark:border-[#325E6A]/40 text-xs">
            <span className="font-bold text-[#224248] dark:text-[#44A1A4] block mb-1">
              Coordinator Internal Remarks:
            </span>
            <p className="text-slate-700 dark:text-slate-300">{complaint.internalRemarks}</p>
          </div>
        )}

        {/* Attachments Section */}
        {attachments.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Media & Attachments ({attachments.length})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {attachments.map((att, idx) => (
                <FilePreview
                  key={idx}
                  file={att}
                  isRemovable={false}
                />
              ))}
            </div>
          </div>
        )}

        {/* Anonymous Guarantee Footer */}
        <div className="p-3.5 bg-emerald-50/70 rounded-xl border border-emerald-200/80 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <p className="text-xs text-emerald-800 leading-snug">
            <strong>Anonymous Grievance:</strong> This submission contains zero student or author identification data.
          </p>
        </div>
      </div>
    </Modal>
  );
}
