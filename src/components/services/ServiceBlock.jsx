import { Link } from 'react-router-dom';
import { ArrowUpRight, AlertCircle } from 'lucide-react';

export default function ServiceBlock({ service, reverse = false }) {
  const enquiryHref = `/contact?type=service&service=${encodeURIComponent(service.title)}`;

  return (
    <article className="grid grid-cols-1 border border-[#D5DCE4] bg-white lg:grid-cols-12">
      {/* Unobstructed Image Column */}
      <div
        className={`aspect-[16/10] w-full overflow-hidden lg:col-span-5 lg:aspect-auto lg:min-h-[340px] ${
          service.isStudioPhoto
            ? 'border-b border-[#ECEFF3] bg-white p-5 lg:border-b-0 lg:border-r'
            : 'bg-[#0B2239]'
        } ${reverse ? 'lg:order-2 lg:border-l lg:border-r-0' : ''}`}
      >
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className={`h-full w-full ${
            service.isStudioPhoto ? 'object-contain' : 'object-cover'
          }`}
        />
      </div>

      {/* Content Column */}
      <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E86400]">
            {service.code}
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-[#0B2239]">
            {service.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
            {service.detailedDescription}
          </p>

          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#334155]">
              Typical Machine &amp; Component Issues Addressed
            </h4>
            <ul className="mt-3 space-y-2">
              {service.typicalProblems.map((problem) => (
                <li
                  key={problem}
                  className="flex items-start gap-2.5 text-sm text-[#0B2239]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E86400]" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 border-t border-[#ECEFF3] pt-5">
          <div className="flex items-start gap-2.5 bg-[#F6F7F9] p-3.5 text-xs leading-relaxed text-[#475569]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0B2239]" />
            <span>{service.assessmentNote}</span>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#64748B]">
              On-site: Pune &amp; PCMC · Courier repair: Maharashtra
            </span>
            <Link
              to={enquiryHref}
              className="inline-flex items-center gap-1.5 bg-[#0B2239] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1A3A5C]"
            >
              <span>Request Service Assessment</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E86400]" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
