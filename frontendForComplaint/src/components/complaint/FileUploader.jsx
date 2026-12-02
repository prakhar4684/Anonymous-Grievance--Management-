import React, { useRef, useState } from 'react';
import { UploadCloud, AlertCircle, Image, Video, Music } from 'lucide-react';
import { FILE_UPLOAD_CONFIG } from '../../utils/constants';
import { formatFileSize } from '../../utils/formatDate';
import { cn } from '../../utils/polymorphic';
import FilePreview from './FilePreview';

export default function FileUploader({
  files = [],
  onFilesAdded,
  onFileRemoved,
  uploadProgress = 0,
  isSubmitting = false,
  error,
}) {
  const [dragActive, setDragActive] = useState(false);
  const [validationError, setValidationError] = useState(null);
  const inputRef = useRef(null);

  const validateAndAddFiles = (selectedFileList) => {
    setValidationError(null);
    const newFiles = Array.from(selectedFileList);

    if (files.length + newFiles.length > FILE_UPLOAD_CONFIG.MAX_FILES_COUNT) {
      setValidationError(
        `You can upload a maximum of ${FILE_UPLOAD_CONFIG.MAX_FILES_COUNT} files in total.`
      );
      return;
    }

    const validFiles = [];
    for (const file of newFiles) {
      if (file.size > FILE_UPLOAD_CONFIG.MAX_FILE_SIZE_BYTES) {
        setValidationError(
          `File "${file.name}" exceeds maximum allowed size of ${formatFileSize(
            FILE_UPLOAD_CONFIG.MAX_FILE_SIZE_BYTES
          )}.`
        );
        return;
      }

      const isAllowedImage = FILE_UPLOAD_CONFIG.ALLOWED_IMAGE_TYPES.includes(file.type);
      const isAllowedVideo = FILE_UPLOAD_CONFIG.ALLOWED_VIDEO_TYPES.includes(file.type);
      const isAllowedAudio = FILE_UPLOAD_CONFIG.ALLOWED_AUDIO_TYPES.includes(file.type);

      if (!isAllowedImage && !isAllowedVideo && !isAllowedAudio && file.type) {
        setValidationError(
          `File "${file.name}" format is not supported. Supported: Images (JPG, PNG, WEBP), Audio (MP3, WAV, M4A), Video (MP4, WEBM).`
        );
        return;
      }

      validFiles.push(file);
    }

    if (validFiles.length > 0) {
      onFilesAdded(validFiles);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndAddFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndAddFiles(e.target.files);
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      {/* Drop Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          'relative border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all duration-200 group',
          dragActive
            ? 'border-[#44A1A4] bg-[#d7eff1]/20 dark:bg-[#142a2e] scale-[0.99]'
            : 'border-[#224248]/20 dark:border-[#325E6A]/40 hover:border-[#44A1A4] bg-slate-50/50 dark:bg-[#0e1d20]/50 hover:bg-[#d7eff1]/10 dark:hover:bg-[#142a2e]',
          isSubmitting && 'opacity-50 pointer-events-none'
        )}
      >
        <input
          ref={inputRef}
          type="file"
          name="attachments"
          multiple
          accept={FILE_UPLOAD_CONFIG.ACCEPT_STRING}
          onChange={handleChange}
          className="hidden"
          disabled={isSubmitting}
        />

        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#18343b] shadow-2xs border border-slate-200 dark:border-[#325E6A]/40 flex items-center justify-center text-[#224248] dark:text-[#44A1A4] group-hover:scale-105 transition-transform">
            <UploadCloud className="w-6 h-6" />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#224248] dark:text-[#d7eff1]">
              <span className="underline decoration-[#FF9A00] underline-offset-2">
                Click to upload
              </span>{' '}
              or drag & drop
            </p>
            <p className="text-xs text-[#325E6A] dark:text-slate-400 mt-1">
              Images (PNG, JPG), Audio (MP3, WAV), or Video (MP4, WEBM)
            </p>
          </div>

          <div className="flex items-center gap-3 pt-1 text-2xs text-slate-400 dark:text-slate-500 font-medium">
            <span className="flex items-center gap-1 text-sky-500">
              <Image className="w-3.5 h-3.5" /> Images
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-[#FF9A00]">
              <Music className="w-3.5 h-3.5" /> Audio
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-[#44A1A4]">
              <Video className="w-3.5 h-3.5" /> Video
            </span>
            <span>•</span>
            <span>Max {FILE_UPLOAD_CONFIG.MAX_FILES_COUNT} files (25MB each)</span>
          </div>
        </div>
      </div>

      {/* Validation / General Error */}
      {(validationError || error) && (
        <div className="flex items-center gap-2 p-3 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-200 text-xs rounded-xl border border-rose-200 dark:border-rose-800 animate-in fade-in">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{validationError || error}</span>
        </div>
      )}

      {/* Progress Bar for Multipart Upload */}
      {isSubmitting && uploadProgress > 0 && (
        <div className="p-4 bg-slate-50 dark:bg-[#122428] rounded-xl border border-slate-200 dark:border-[#325E6A]/40 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[#224248] dark:text-[#d7eff1]">
            <span>Uploading complaint & attachments...</span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="w-full h-2 bg-slate-200 dark:bg-[#18343b] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FF9A00] transition-all duration-300 rounded-full"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Selected Files List with Polymorphic Previews */}
      {files.length > 0 && (
        <div className="space-y-2.5 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-400">
              Attached Files ({files.length}/{FILE_UPLOAD_CONFIG.MAX_FILES_COUNT})
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {files.map((file, index) => (
              <FilePreview
                key={`${file.name}-${index}`}
                file={file}
                onRemove={() => onFileRemoved(index)}
                isRemovable={!isSubmitting}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
