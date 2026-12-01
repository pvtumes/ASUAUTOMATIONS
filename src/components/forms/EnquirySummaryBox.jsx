import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
  RotateCcw,
  Info,
  AlertTriangle,
} from 'lucide-react';
import { buildMailtoUrl, buildWhatsAppUrl } from '../../services/enquiryService';
import { CONTACT_CONFIG } from '../../data/company';

export default function EnquirySummaryBox({
  title,
  subject,
  formattedText,
  attachments = [],
  deliveryStatus,
  onEditAgain,
}) {
  const [copied, setCopied] = useState(false);

  const mailtoUrl = buildMailtoUrl(subject, formattedText);
  const whatsappUrl = buildWhatsAppUrl(formattedText);
  const wasEmailed = deliveryStatus?.sent === true;
  const emailFailed = deliveryStatus?.reason === 'error';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="border border-[#0B2239] bg-[#F6F7F9] p-6">
      <div className="flex items-start justify-between gap-4 border-b border-[#D5DCE4] pb-4">
        <div>
          <span
            className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${
              wasEmailed ? 'text-[#065F46]' : 'text-[#E86400]'
            }`}
          >
            {wasEmailed ? 'Enquiry Sent via Email' : 'Enquiry Summary Prepared'}
          </span>
          <h3 className="mt-1 font-display text-xl font-bold text-[#0B2239]">{title}</h3>
        </div>
        <button
          type="button"
          onClick={onEditAgain}
          className="inline-flex items-center gap-1.5 border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0B2239] hover:border-[#0B2239]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Edit Form</span>
        </button>
      </div>

      {wasEmailed ? (
        <div className="mt-4 flex items-start gap-2.5 border border-[#065F46]/30 bg-[#D1FAE5]/40 p-3.5 text-xs leading-relaxed text-[#065F46]">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#065F46]" />
          <span>
            Your enquiry has been sent directly to{' '}
            <strong>{CONTACT_CONFIG.email.display}</strong>. You can also forward a copy on
            WhatsApp below for faster coordination.
          </span>
        </div>
      ) : emailFailed ? (
        <div className="mt-4 flex items-start gap-2.5 border border-[#92400E]/30 bg-[#FEF3C7]/60 p-3.5 text-xs leading-relaxed text-[#78350F]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#92400E]" />
          <span>
            Automatic email delivery could not complete ({deliveryStatus.errorMessage}). Please use{' '}
            <strong>Send via WhatsApp</strong>, <strong>Open Email Draft</strong>, or{' '}
            <strong>Copy Enquiry Summary</strong> below so your request reaches us immediately.
          </span>
        </div>
      ) : (
        <div className="mt-4 flex items-start gap-2.5 border border-[#1A3A5C]/20 bg-white p-3.5 text-xs leading-relaxed text-[#475569]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3A5C]" />
          <span>
            Your enquiry summary is validated and ready. Click <strong>Send via WhatsApp</strong>{' '}
            or <strong>Open Email Draft</strong> below to send your enquiry directly to{' '}
            <strong>{CONTACT_CONFIG.email.display}</strong>.
          </span>
        </div>
      )}

      <pre className="mt-4 overflow-x-auto whitespace-pre-wrap border border-[#D5DCE4] bg-white p-4 font-mono text-xs leading-relaxed text-[#0B2239]">
        {formattedText}
      </pre>

      {attachments.length > 0 && (
        <p className="mt-2.5 text-xs text-[#475569]">
          Selected reference photos ({attachments.length}): please attach these files directly in
          WhatsApp or your email client if needed.
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#065F46] bg-[#065F46] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#047857] transition-colors"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Send via WhatsApp</span>
          </a>
        ) : (
          <span
            title="Configure WhatsApp number in src/data/company.js to activate direct WhatsApp link"
            className="inline-flex items-center gap-2 border border-[#D5DCE4] bg-[#ECEFF3] px-4 py-2.5 font-mono text-[11px] text-[#5B6B7C]"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>WhatsApp: {CONTACT_CONFIG.whatsapp.display}</span>
          </span>
        )}

        {mailtoUrl ? (
          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-2 border border-[#0B2239] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B2239] hover:bg-[#ECEFF3] transition-colors"
          >
            <Mail className="h-4 w-4" />
            <span>Open Email Draft</span>
          </a>
        ) : (
          <span
            title="Configure email address in src/data/company.js to activate direct mailto link"
            className="inline-flex items-center gap-2 border border-[#D5DCE4] bg-[#ECEFF3] px-4 py-2.5 font-mono text-[11px] text-[#5B6B7C]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email: {CONTACT_CONFIG.email.display}</span>
          </span>
        )}

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 bg-[#0B2239] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#1A3A5C] transition-colors"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          <span>{copied ? 'Copied to Clipboard' : 'Copy Enquiry Summary'}</span>
        </button>
      </div>
    </div>
  );
}
