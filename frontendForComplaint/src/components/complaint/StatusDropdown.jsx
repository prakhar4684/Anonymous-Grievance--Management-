import React, { useState } from 'react';
import { ChevronDown, CheckCircle2, Clock, PlayCircle } from 'lucide-react';
import { COMPLAINT_STATUS, STATUS_LIST } from '../../utils/constants';
import { cn } from '../../utils/polymorphic';
import ConfirmDialog from '../common/ConfirmDialog';

export default function StatusDropdown({
  complaintId,
  currentStatus,
  onStatusChange,
  disabled = false,
  variant = 'buttons', // 'dropdown' | 'buttons'
}) {
  const [selectedTargetStatus, setSelectedTargetStatus] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSelectStatus = (targetStatus) => {
    if (targetStatus === currentStatus || disabled || isUpdating) return;
    setSelectedTargetStatus(targetStatus);
    setIsConfirmOpen(true);
  };

  const handleConfirm = async (payload) => {
    const finalPayload = payload || selectedTargetStatus;
    if (!finalPayload) return;
    setIsUpdating(true);
    try {
      await onStatusChange(complaintId, finalPayload);
      setIsConfirmOpen(false);
    } finally {
      setIsUpdating(false);
      setSelectedTargetStatus(null);
    }
  };

  if (variant === 'buttons') {
    return (
      <>
        <div className="flex items-center gap-1.5 flex-wrap">
          {currentStatus !== COMPLAINT_STATUS.UNDER_REVIEW && (
            <button
              type="button"
              disabled={disabled || isUpdating}
              onClick={() => handleSelectStatus(COMPLAINT_STATUS.UNDER_REVIEW)}
              className="text-2xs font-medium px-2 py-1 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 transition-colors disabled:opacity-50"
            >
              Review
            </button>
          )}

          {currentStatus !== COMPLAINT_STATUS.IN_PROGRESS && (
            <button
              type="button"
              disabled={disabled || isUpdating}
              onClick={() => handleSelectStatus(COMPLAINT_STATUS.IN_PROGRESS)}
              className="text-2xs font-medium px-2 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors disabled:opacity-50"
            >
              In Progress
            </button>
          )}

          {currentStatus !== COMPLAINT_STATUS.RESOLVED && (
            <button
              type="button"
              disabled={disabled || isUpdating}
              onClick={() => handleSelectStatus(COMPLAINT_STATUS.RESOLVED)}
              className="text-2xs font-medium px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors disabled:opacity-50"
            >
              Resolve
            </button>
          )}

          {currentStatus !== COMPLAINT_STATUS.REJECTED && (
            <button
              type="button"
              disabled={disabled || isUpdating}
              onClick={() => handleSelectStatus(COMPLAINT_STATUS.REJECTED)}
              className="text-2xs font-medium px-2 py-1 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 transition-colors disabled:opacity-50"
            >
              Reject
            </button>
          )}
        </div>

        <ConfirmDialog
          isOpen={isConfirmOpen}
          onClose={() => setIsConfirmOpen(false)}
          onConfirm={handleConfirm}
          complaintId={complaintId}
          currentStatus={currentStatus}
          newStatus={selectedTargetStatus}
          isLoading={isUpdating}
        />
      </>
    );
  }

  // Dropdown style
  return (
    <>
      <div className="relative inline-block text-left">
        <select
          value={currentStatus}
          onChange={(e) => handleSelectStatus(e.target.value)}
          disabled={disabled || isUpdating}
          className="text-xs font-semibold rounded-xl border border-slate-200 bg-white py-1.5 pl-3 pr-8 text-slate-800 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900 shadow-2xs disabled:opacity-50 cursor-pointer"
        >
          {STATUS_LIST.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirm}
        complaintId={complaintId}
        currentStatus={currentStatus}
        newStatus={selectedTargetStatus}
        isLoading={isUpdating}
      />
    </>
  );
}
