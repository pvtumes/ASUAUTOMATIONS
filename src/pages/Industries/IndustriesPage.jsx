import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Container from '../../components/common/Container';
import PageMeta from '../../components/common/PageMeta';
import PageBanner from '../../components/common/PageBanner';
import Reveal from '../../components/common/Reveal';
import { getIndustries } from '../../services/catalogService';

export default function IndustriesPage() {
  const industries = getIndustries();

  return (
    <>
      <PageMeta
        title="Industries Served | ASU Automations — Pune & Maharashtra"
        description="CNC/VMC spare parts supply and maintenance support for automotive manufacturing, precision engineering, machine shops, and industrial production plants across Pune and Maharashtra."
        keywords="automotive CNC spares Pune, precision engineering VMC support, machine shop maintenance Pimpri-Chinchwad, industrial manufacturing spares"
      />

      <PageBanner
        eyebrow="Industrial Sectors & Applications"
        title="Industries & Customer Segments"
        description="ASU Automations structures its component sourcing and CNC/VMC maintenance support for manufacturing units, machine shops, and plant maintenance teams dependent on reliable machining uptime."
      />

      {/* Industry Grid */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {industries.map((ind, idx) => (
              <Reveal key={ind.id} delay={idx * 0.04}>
                <article className="flex h-full flex-col border border-[#D5DCE4] bg-white transition-colors hover:border-[#0B2239]">
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#ECEFF3] bg-[#0B2239]">
                    <img
                      src={ind.image}
                      alt={ind.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-display text-xl font-bold text-[#0B2239]">
                      {ind.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{ind.summary}</p>

                    <div className="mt-4 border-t border-[#ECEFF3] pt-4">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Typical Machining Equipment
                      </span>
                      <span className="mt-1 block text-sm font-medium text-[#0B2239]">
                        {ind.equipmentFocus}
                      </span>
                    </div>

                    <div className="mt-4 flex-1 border-t border-[#ECEFF3] pt-4">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Spare &amp; Maintenance Requirements
                      </span>
                      <ul className="mt-2.5 space-y-2">
                        {ind.supportNeeds.map((need) => (
                          <li
                            key={need}
                            className="flex items-start gap-2 text-sm text-[#334155]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
                            <span>{need}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-4 border-t border-[#ECEFF3] pt-4">
                      <Link
                        to="/products"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B2239] underline decoration-[#E86400] decoration-2 underline-offset-4"
                      >
                        <span>Browse Spares</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#475569] hover:text-[#0B2239]"
                      >
                        <span>Discuss Requirements</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
