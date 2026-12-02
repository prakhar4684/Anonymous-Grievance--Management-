import React, { useState } from 'react';
import Modal from './Modal';
import Button from './Button';
import StatusBadge from './StatusBadge';
import { AlertTriangle, ArrowRight } from 'lucide-react';

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Status Change',
  complaintId,
  currentStatus,
  newStatus,
  isLoading = false,
}) {
  const [rejectionReason, setRejectionReason] = useState('');
  const [remark, setRemark] = useState('');

  const isRejecting = newStatus === 'Rejected';

  const handleConfirm = () => {
    if (isRejecting && !rejectionReason.trim()) {
      return;
    }
    onConfirm({
      status: newStatus,
      rejectionReason: rejectionReason.trim(),
      remark: remark.trim(),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={isLoading ? () => {} : onClose}
      maxWidth="max-w-md"
      showCloseButton={!isLoading}
    >
      <div className="space-y-4 text-left">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-50 dark:bg-amber-950/40 text-amber-600 rounded-xl border border-amber-200 dark:border-amber-800">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h4>
            <p className="text-xs text-slate-500 font-mono mt-0.5">
              ID: {complaintId || 'Unknown'}
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Update the lifecycle status of this anonymous complaint:
        </p>

        {/* Transition Display */}
        <div className="p-3.5 bg-slate-50 dark:bg-[#0e1d20] rounded-xl border border-slate-200/80 dark:border-[#325E6A]/40 flex items-center justify-between">
          <div className="text-left">
            <span className="block text-2xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
              Current
            </span>
            <StatusBadge status={currentStatus} size="sm" />
          </div>

          <div className="text-slate-400 px-2">
            <ArrowRight className="w-4 h-4" />
          </div>

          <div className="text-right">
            <span className="block text-2xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
              Target
            </span>
            <StatusBadge status={newStatus} size="sm" />
          </div>
        </div>

        {/* Rejection Reason (Mandatory when rejecting) */}
        {isRejecting && (
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Rejection Reason <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={3}
              placeholder="Explain clearly why this complaint cannot be acted upon..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="w-full p-2.5 text-xs rounded-xl border border-rose-300 dark:border-rose-800 bg-white dark:bg-[#0e1d20] text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>
        )}

        {/* Internal Remarks */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Internal Note / Resolution Remarks (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Dispatched maintenance team / verified with laboratory staff"
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#325E6A]/50 bg-white dark:bg-[#0e1d20] text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4]"
          />
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-[#325E6A]/30">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleConfirm}
            isLoading={isLoading}
            disabled={isRejecting && !rejectionReason.trim()}
          >
            Confirm & Save
          </Button>
        </div>
      </div>
    </Modal>
  );
}
