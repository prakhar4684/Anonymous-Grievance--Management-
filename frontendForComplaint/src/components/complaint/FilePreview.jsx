import React, { useState, useEffect } from 'react';
import { Image, Video, Music, FileText, X, Eye } from 'lucide-react';
import { formatFileSize } from '../../utils/formatDate';
import { cn } from '../../utils/polymorphic';
import Modal from '../common/Modal';

export default function FilePreview({
  file,
  onRemove,
  isRemovable = true,
  className,
}) {
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isFileObject = file instanceof File;
  const fileName = isFileObject ? file.name : (file.name || file.filename || file.url || 'Attachment');
  const fileSize = isFileObject ? file.size : file.size;
  const fileType = isFileObject ? file.type : (file.type || file.mimetype || '');

  const isImage = fileType.startsWith('image/') || /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(fileName);
  const isVideo = fileType.startsWith('video/') || /\.(mp4|webm|mov|mkv)$/i.test(fileName);
  const isAudio = fileType.startsWith('audio/') || /\.(mp3|wav|ogg|m4a)$/i.test(fileName);

  useEffect(() => {
    if (isFileObject) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      return () => {
        URL.revokeObjectURL(url);
      };
    } else if (typeof file === 'string') {
      setPreviewUrl(file);
    } else if (file?.url) {
      setPreviewUrl(file.url);
    }
  }, [file, isFileObject]);

  const getIcon = () => {
    if (isImage) return <Image className="w-5 h-5 text-sky-500" />;
    if (isVideo) return <Video className="w-5 h-5 text-[#44A1A4]" />;
    if (isAudio) return <Music className="w-5 h-5 text-[#FF9A00]" />;
    return <FileText className="w-5 h-5 text-slate-500" />;
  };

  return (
    <>
      <div
        className={cn(
          'group relative flex items-center gap-3 p-3 bg-white dark:bg-[#122428] rounded-xl border border-slate-200/80 dark:border-[#325E6A]/40 shadow-2xs hover:border-[#44A1A4] transition-all text-slate-800 dark:text-[#d7eff1]',
          className
        )}
      >
        <div className="relative w-12 h-12 rounded-lg bg-slate-100 dark:bg-[#18343b] flex-shrink-0 flex items-center justify-center overflow-hidden border border-slate-100 dark:border-[#325E6A]/30">
          {isImage && previewUrl ? (
            <img
              src={previewUrl}
              alt={fileName}
              className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setIsModalOpen(true)}
            />
          ) : (
            getIcon()
          )}
        </div>

        <div className="flex-1 min-w-0 pr-2">
          <p className="text-xs font-semibold text-slate-800 dark:text-[#d7eff1] truncate" title={fileName}>
            {fileName}
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            {fileSize ? (
              <span className="text-2xs text-slate-400 dark:text-slate-500 font-medium">
                {formatFileSize(fileSize)}
              </span>
            ) : null}
            <span className="text-2xs uppercase tracking-wider text-[#325E6A] dark:text-[#7fc9cf] font-semibold">
              {isImage ? 'Image' : isVideo ? 'Video' : isAudio ? 'Audio' : 'File'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {previewUrl && (
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#18343b] transition-colors"
              title="Preview media"
              aria-label="Preview media"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}

          {isRemovable && onRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              title="Remove file"
              aria-label="Remove file"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {previewUrl && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={fileName}
          subtitle={isImage ? 'Image Preview' : isVideo ? 'Video Player' : 'Audio Player'}
          maxWidth="max-w-3xl"
        >
          <div className="flex flex-col items-center justify-center p-2">
            {isImage && (
              <img
                src={previewUrl}
                alt={fileName}
                className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain shadow-sm"
              />
            )}
            {isVideo && (
              <video
                controls
                src={previewUrl}
                className="max-h-[70vh] w-full rounded-xl bg-black shadow-sm"
              >
                Your browser does not support playing this video.
              </video>
            )}
            {isAudio && (
              <div className="w-full py-8 px-4 flex flex-col items-center space-y-4 bg-slate-50 dark:bg-[#0e1d20] rounded-xl">
                <Music className="w-12 h-12 text-[#FF9A00] animate-pulse" />
                <audio controls src={previewUrl} className="w-full max-w-md">
                  Your browser does not support the audio element.
                </audio>
              </div>
            )}
            {!isImage && !isVideo && !isAudio && (
              <div className="p-8 text-center text-slate-500">
                <FileText className="w-16 h-16 mx-auto mb-2 text-slate-400" />
                <p className="text-sm">Preview not available for this file type.</p>
              </div>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}
