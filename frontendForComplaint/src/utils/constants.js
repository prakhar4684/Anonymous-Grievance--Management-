/**
 * Application Constants
 */

export const COMPLAINT_STATUS = {
  SUBMITTED: 'Submitted',
  UNDER_REVIEW: 'Under Review',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
  REJECTED: 'Rejected',
  PENDING: 'Pending',
};

export const STATUS_LIST = [
  COMPLAINT_STATUS.SUBMITTED,
  COMPLAINT_STATUS.UNDER_REVIEW,
  COMPLAINT_STATUS.IN_PROGRESS,
  COMPLAINT_STATUS.RESOLVED,
  COMPLAINT_STATUS.REJECTED,
];

export const FILE_UPLOAD_CONFIG = {
  MAX_FILE_SIZE_BYTES: 25 * 1024 * 1024, // 25 MB max per file
  MAX_FILES_COUNT: 5,
  ALLOWED_IMAGE_TYPES: [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/svg+xml',
    'image/bmp',
  ],
  ALLOWED_VIDEO_TYPES: [
    'video/mp4',
    'video/webm',
    'video/quicktime',
    'video/mov',
    'video/x-matroska',
    'video/ogg',
    'video/avi',
    'video/3gpp',
  ],
  ALLOWED_AUDIO_TYPES: [
    'audio/mpeg',
    'audio/mp3',
    'audio/wav',
    'audio/x-wav',
    'audio/ogg',
    'audio/m4a',
    'audio/x-m4a',
    'audio/aac',
    'audio/webm',
    'audio/flac',
  ],
  get ACCEPT_STRING() {
    return [
      ...this.ALLOWED_IMAGE_TYPES,
      ...this.ALLOWED_VIDEO_TYPES,
      ...this.ALLOWED_AUDIO_TYPES,
      '.jpg', '.jpeg', '.png', '.webp', '.gif',
      '.mp3', '.wav', '.m4a', '.aac', '.ogg',
      '.mp4', '.mov', '.webm', '.mkv', '.avi'
    ].join(',');
  }
};

export const NAV_LINKS = [
  { label: 'Submit Complaint', path: '/submit' },
  { label: 'Public Dashboard', path: '/dashboard' },
  { label: 'Coordinator Portal', path: '/coordinator' },
];
