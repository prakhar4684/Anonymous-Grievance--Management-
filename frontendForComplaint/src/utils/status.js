import { COMPLAINT_STATUS } from './constants';

/**
 * Status Configuration & Badge Helpers aligned with palette:
 * #224248, #325E6A, #44A1A4, #FF9A00
 */
export const STATUS_CONFIG = {
  [COMPLAINT_STATUS.SUBMITTED]: {
    label: 'Submitted',
    color: 'slate',
    bgClass: 'bg-slate-100 dark:bg-slate-800',
    textClass: 'text-slate-800 dark:text-slate-200',
    borderClass: 'border-slate-300 dark:border-slate-700',
    dotClass: 'bg-slate-500',
    chartColor: '#64748b',
    description: 'Complaint has been received and logged in the system.'
  },
  [COMPLAINT_STATUS.PENDING]: {
    label: 'Pending',
    color: 'orange',
    bgClass: 'bg-[#FF9A00]/10',
    textClass: 'text-[#cc7a00]',
    borderClass: 'border-[#FF9A00]/30',
    dotClass: 'bg-[#FF9A00]',
    chartColor: '#FF9A00',
    description: 'Complaint is awaiting initial review by the coordinator.'
  },
  [COMPLAINT_STATUS.UNDER_REVIEW]: {
    label: 'Under Review',
    color: 'amber',
    bgClass: 'bg-amber-50 dark:bg-amber-950/40',
    textClass: 'text-amber-800 dark:text-amber-300',
    borderClass: 'border-amber-200 dark:border-amber-800',
    dotClass: 'bg-amber-500',
    chartColor: '#f59e0b',
    description: 'Complaint is actively being evaluated by the coordinator.'
  },
  [COMPLAINT_STATUS.IN_PROGRESS]: {
    label: 'In Progress',
    color: 'teal',
    bgClass: 'bg-[#44A1A4]/15',
    textClass: 'text-[#224248] dark:text-[#d7eff1]',
    borderClass: 'border-[#44A1A4]/40',
    dotClass: 'bg-[#44A1A4]',
    chartColor: '#44A1A4',
    description: 'Investigation or corrective action is currently underway.'
  },
  [COMPLAINT_STATUS.RESOLVED]: {
    label: 'Resolved',
    color: 'emerald',
    bgClass: 'bg-emerald-50 dark:bg-emerald-950/40',
    textClass: 'text-emerald-700 dark:text-emerald-300',
    borderClass: 'border-emerald-200 dark:border-emerald-800',
    dotClass: 'bg-emerald-500',
    chartColor: '#10b981',
    description: 'Complaint has been addressed and concluded.'
  },
  [COMPLAINT_STATUS.REJECTED]: {
    label: 'Rejected',
    color: 'rose',
    bgClass: 'bg-rose-50 dark:bg-rose-950/40',
    textClass: 'text-rose-700 dark:text-rose-300',
    borderClass: 'border-rose-200 dark:border-rose-800',
    dotClass: 'bg-rose-500',
    chartColor: '#f43f5e',
    description: 'Complaint was reviewed and rejected with an authorized reason.'
  }
};

export function getStatusDetails(status) {
  return STATUS_CONFIG[status] || {
    label: status || 'Unknown',
    color: 'slate',
    bgClass: 'bg-slate-50',
    textClass: 'text-slate-700',
    borderClass: 'border-slate-200',
    dotClass: 'bg-slate-400',
    chartColor: '#94a3b8',
    description: ''
  };
}
