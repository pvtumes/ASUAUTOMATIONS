export default function SectionHeader({
  eyebrow,
  title,
  description,
  dark = false,
  align = 'left',
  className = '',
}) {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <div className={`flex items-center gap-2.5 ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="h-[2px] w-5 bg-[#E86400]" aria-hidden="true" />
          <p
            className={`text-xs font-semibold uppercase tracking-[0.14em] ${
              dark ? 'text-[#CBD5E1]' : 'text-[#475569]'
            }`}
          >
            {eyebrow}
          </p>
        </div>
      )}
      <h2
        className={`mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl lg:text-[34px] lg:leading-[1.18] ${
          dark ? 'text-white' : 'text-[#0B2239]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            dark ? 'text-[#CBD5E1]' : 'text-[#475569]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
