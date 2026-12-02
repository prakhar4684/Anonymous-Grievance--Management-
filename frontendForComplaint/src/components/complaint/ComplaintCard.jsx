import React, { useState } from 'react';
import Card from '../common/Card';
import StatusBadge from '../common/StatusBadge';
import StatusDropdown from './StatusDropdown';
import ComplaintDetailModal from './ComplaintDetailModal';
import { formatDate, formatRelativeTime } from '../../utils/formatDate';
import { Paperclip, Eye, Clock, Calendar, Folder } from 'lucide-react';
import Button from '../common/Button';

export default function ComplaintCard({
  complaint,
  onStatusChange,
  pageName,
  isUpdating = false,
}) {
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const id = complaint.complaintId || complaint._id;
  const attachments = Array.isArray(complaint.attachments) ? complaint.attachments : [];
  const description = complaint.description || '';
  const isLongDescription = description.length > 150;

  return (
    <>
      <Card
        padding="default"
        hoverEffect
        className="flex flex-col justify-between border-slate-200/80 bg-white"
      >
        <div className="space-y-3.5">
          {/* Card Top: ID & Status */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
              {id}
            </span>
            <StatusBadge status={complaint.status} size="sm" />
          </div>

          {/* Department / Category */}
          {pageName && (
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <Folder className="w-3.5 h-3.5 text-slate-400" />
              <span>{pageName}</span>
            </div>
          )}

          {/* Title */}
          <h4
            className="text-base font-bold text-slate-900 leading-snug cursor-pointer hover:text-slate-700 transition-colors"
            onClick={() => setIsDetailOpen(true)}
          >
            {complaint.title}
          </h4>

          {/* Description Snippet */}
          <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              {isExpanded || !isLongDescription
                ? description
                : `${description.slice(0, 150)}...`}
            </p>
            {isLongDescription && (
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-xs font-semibold text-slate-900 hover:underline mt-1 focus:outline-none"
              >
                {isExpanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>

          {/* Attachments Summary */}
          {attachments.length > 0 && (
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-md font-medium">
                <Paperclip className="w-3.5 h-3.5 text-slate-400" />
                {attachments.length} {attachments.length === 1 ? 'attachment' : 'attachments'}
              </span>
            </div>
          )}
        </div>

        {/* Card Footer: Metadata & Actions */}
        <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between text-2xs text-slate-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatRelativeTime(complaint.createdAt)}
            </span>
            <span>
              Updated {formatDate(complaint.updatedAt || complaint.createdAt)}
            </span>
          </div>

          {/* Status Actions */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <StatusDropdown
              complaintId={id}
              currentStatus={complaint.status}
              onStatusChange={onStatusChange}
              disabled={isUpdating}
              variant="buttons"
            />

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsDetailOpen(true)}
              leftIcon={Eye}
              className="text-xs px-2.5 py-1 text-slate-600"
            >
              View
            </Button>
          </div>
        </div>
      </Card>

      {/* Detail Modal */}
      <ComplaintDetailModal
        complaint={complaint}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onStatusChange={onStatusChange}
        pageName={pageName}
      />
    </>
  );
}
