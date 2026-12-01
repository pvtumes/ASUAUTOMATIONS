const TONE_MAP = {
  enquiry: 'border-[#CBD5E1] bg-[#F6F7F9] text-[#1A3A5C]',
  sample: 'border-[#D97706]/30 bg-[#FEF3C7]/60 text-[#78350F]',
  success: 'border-[#065F46]/30 bg-[#D1FAE5]/60 text-[#065F46]',
  neutral: 'border-[#CBD5E1] bg-[#ECEFF3] text-[#0B2239]',
  dark: 'border-white/20 bg-white/10 text-white',
};

export default function StatusBadge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center border px-2 py-0.5 text-[11px] font-medium tracking-wide ${
        TONE_MAP[tone] || TONE_MAP.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
