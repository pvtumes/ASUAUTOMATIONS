import Container from './Container';

export default function PageBanner({ eyebrow, title, description }) {
  return (
    <section className="border-b border-[#D5DCE4] bg-[#F6F7F9] py-10 sm:py-14">
      <Container>
        {eyebrow && (
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-5 bg-[#E86400]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#475569]">
              {eyebrow}
            </p>
          </div>
        )}
        <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-[#0B2239] sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
