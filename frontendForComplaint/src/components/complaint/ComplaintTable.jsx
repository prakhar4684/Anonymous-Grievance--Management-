import React, { useState } from 'react';
import StatusBadge from '../common/StatusBadge';
import StatusDropdown from './StatusDropdown';
import ComplaintDetailModal from './ComplaintDetailModal';
import { formatDate, formatRelativeTime } from '../../utils/formatDate';
import { Paperclip, Eye, ExternalLink } from 'lucide-react';
import Button from '../common/Button';

export default function ComplaintTable({
  complaints = [],
  pages = [],
  onStatusChange,
  isUpdating = false,
}) {
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const getPageName = (pageId) => {
    if (!pageId) return '—';
    const cleanId = pageId?._id || pageId?.pageId || pageId;
    const found = pages.find((p) => (p._id || p.pageId || p.id) === cleanId);
    return found ? found.name : 'General';
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th scope="col" className="py-3.5 px-4 sm:px-6">Complaint ID</th>
                <th scope="col" className="py-3.5 px-4 sm:px-6">Title & Summary</th>
                <th scope="col" className="py-3.5 px-4">Department / Page</th>
                <th scope="col" className="py-3.5 px-4">Date</th>
                <th scope="col" className="py-3.5 px-4">Status</th>
                <th scope="col" className="py-3.5 px-4 text-right">Update Status</th>
                <th scope="col" className="py-3.5 px-4 text-center">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {complaints.map((complaint) => {
                const id = complaint.complaintId || complaint._id;
                const pageName = getPageName(complaint.pageId);
                const attachmentsCount = Array.isArray(complaint.attachments)
                  ? complaint.attachments.length
                  : 0;

                return (
                  <tr
                    key={id}
                    className="hover:bg-slate-50/60 transition-colors group"
                  >
                    {/* Complaint ID */}
                    <td className="py-4 px-4 sm:px-6 font-mono text-xs font-bold text-slate-700 whitespace-nowrap">
                      {id}
                    </td>

                    {/* Title & Preview */}
                    <td className="py-4 px-4 sm:px-6 max-w-xs sm:max-w-sm">
                      <div
                        className="font-semibold text-slate-900 truncate hover:text-slate-700 cursor-pointer"
                        onClick={() => setSelectedComplaint(complaint)}
                      >
                        {complaint.title}
                      </div>
                      <div className="text-xs text-slate-500 truncate mt-0.5">
                        {complaint.description}
                      </div>
                    </td>

                    {/* Page / Department */}
                    <td className="py-4 px-4 text-xs font-medium text-slate-600 whitespace-nowrap">
                      {pageName}
                    </td>

                    {/* Created Date */}
                    <td className="py-4 px-4 text-xs text-slate-500 whitespace-nowrap">
                      <div>{formatDate(complaint.createdAt)}</div>
                      <div className="text-2xs text-slate-400">
                        {formatRelativeTime(complaint.createdAt)}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <StatusBadge status={complaint.status} size="sm" />
                      {attachmentsCount > 0 && (
                        <span className="inline-flex items-center gap-1 ml-2 text-2xs text-slate-400 font-medium">
                          <Paperclip className="w-3 h-3" /> {attachmentsCount}
                        </span>
                      )}
                    </td>

                    {/* Status Update Trigger */}
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <StatusDropdown
                        complaintId={id}
                        currentStatus={complaint.status}
                        onStatusChange={onStatusChange}
                        disabled={isUpdating}
                        variant="dropdown"
                      />
                    </td>

                    {/* Action */}
                    <td className="py-4 px-4 text-center whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedComplaint(complaint)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                        title="View Full Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {selectedComplaint && (
        <ComplaintDetailModal
          complaint={selectedComplaint}
          isOpen={!!selectedComplaint}
          onClose={() => setSelectedComplaint(null)}
          onStatusChange={onStatusChange}
          pageName={getPageName(selectedComplaint.pageId)}
        />
      )}
    </>
  );
}
