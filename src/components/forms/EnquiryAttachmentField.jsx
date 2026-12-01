import { useRef } from 'react';
import { Paperclip, X, Info } from 'lucide-react';
import { formatFileSize } from '../../utils/formatters';

export default function EnquiryAttachmentField({
  files,
  onFilesChange,
  label = 'Reference Photos (Nameplate / Component / Alarm Screen)',
}) {
  const inputRef = useRef(null);

  const handleFileSelect = (event) => {
    const selected = Array.from(event.target.files || []);
    if (selected.length === 0) return;

    const imageFiles = selected
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, 3)
      .map((file) => ({
        file,
        name: file.name,
        size: file.size,
        previewUrl: URL.createObjectURL(file),
      }));

    onFilesChange([...files, ...imageFiles].slice(0, 3));
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleRemove = (index) => {
    const target = files[index];
    if (target?.previewUrl) {
      URL.revokeObjectURL(target.previewUrl);
    }
    onFilesChange(files.filter((_, i) => i !== index));
  };

  return (
    <div>
      <span className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]">
        {label}
      </span>

      <div className="mt-1.5 border border-dashed border-[#A7B0BA] bg-[#F6F7F9] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#475569]">
            <Paperclip className="h-4 w-4 text-[#1A3A5C]" />
            <span>Select up to 3 reference images (JPG, PNG, WebP)</span>
          </div>
          <label className="cursor-pointer border border-[#0B2239] bg-white px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[#0B2239] hover:bg-[#0B2239] hover:text-white transition-colors">
            <span>Select Images</span>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              className="sr-only"
            />
          </label>
        </div>

        <p className="mt-2.5 flex items-start gap-1.5 text-[11px] leading-relaxed text-[#5B6B7C]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1A3A5C]" />
          <span>
            Frontend preview only: selected files are not uploaded to a server in this version.
            Attach these photos manually when emailing or messaging on WhatsApp.
          </span>
        </p>

        {files.length > 0 && (
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {files.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="relative flex items-center gap-2.5 border border-[#D5DCE4] bg-white p-2"
              >
                <img
                  src={item.previewUrl}
                  alt={`Reference upload ${item.name}`}
                  className="h-12 w-12 shrink-0 object-cover border border-[#ECEFF3]"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-[#0B2239]">{item.name}</p>
                  <p className="font-mono text-[10px] text-[#5B6B7C]">
                    {formatFileSize(item.size)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  aria-label={`Remove ${item.name}`}
                  className="p-1 text-[#5B6B7C] hover:text-[#0B2239]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
