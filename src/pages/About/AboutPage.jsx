import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Container from '../../components/common/Container';
import SectionHeader from '../../components/common/SectionHeader';
import PageMeta from '../../components/common/PageMeta';
import PageBanner from '../../components/common/PageBanner';
import { MEDIA } from '../../assets/media';
import { COMPANY_INFO } from '../../data/company';
import { getIndustries } from '../../services/catalogService';

export default function AboutPage() {
  const industries = getIndustries();

  return (
    <>
      <PageMeta
        title="About ASU Automations | CNC & VMC Spares & Maintenance — Pimpri-Chinchwad, Pune"
        description="ASU Automations is an independent CNC and VMC spare-parts supplier and industrial repair provider in Chinchwad, Pimpri-Chinchwad, supporting Fanuc, Siemens, Mitsubishi Electric, and Yaskawa systems."
        keywords="ASU Automations, CNC spare parts Pune, Pimpri-Chinchwad, Fanuc, Siemens, Mitsubishi Electric, Yaskawa, CNC maintenance"
      />

      <PageBanner
        eyebrow="Company Profile"
        title="About ASU Automations"
        description="An independent industrial spare-parts supplier and CNC/VMC repair & maintenance solutions provider based in Chinchwad, Pimpri-Chinchwad, Maharashtra."
      />

      {/* Introduction & Activities */}
      <section className="border-b border-[#D5DCE4] py-14 sm:py-18">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Business Overview"
                title="Connecting Industrial Workshops With Verified Components & Machine Support"
              />
              <p className="mt-4 text-base leading-relaxed text-[#334155]">
                ASU Automations sources CNC and VMC machine spare parts, industrial automation
                hardware, and electrical control components from multiple manufacturers,
                distributors, and suppliers across India to support manufacturing facilities,
                machine shops, and engineering workshops.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Alongside pan-India component supply, we deliver on-site CNC/VMC repair,
                troubleshooting, servo and spindle support, and preventive maintenance across Pune
                and Pimpri-Chinchwad, as well as courier-based bench repair across Maharashtra.
              </p>

              {/* Conditionally rendered verified establishment & workshop details */}
              {(COMPANY_INFO.about.establishmentYear || COMPANY_INFO.about.workshopDetails) && (
                <div className="mt-6 grid grid-cols-1 gap-4 border border-[#D5DCE4] bg-[#F6F7F9] p-5 sm:grid-cols-2">
                  {COMPANY_INFO.about.establishmentYear && (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                        Established
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-[#0B2239]">
                        {COMPANY_INFO.about.establishmentYear}
                      </p>
                    </div>
                  )}
                  {COMPANY_INFO.about.workshopDetails && (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                        Workshop Facility
                      </p>
                      <p className="mt-1 text-sm text-[#334155]">
                        {COMPANY_INFO.about.workshopDetails}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Conditionally rendered Mission & Vision */}
              {(COMPANY_INFO.about.mission || COMPANY_INFO.about.vision) && (
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {COMPANY_INFO.about.mission && (
                    <div className="border border-[#D5DCE4] bg-white p-5">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0B2239]">
                        Mission
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {COMPANY_INFO.about.mission}
                      </p>
                    </div>
                  )}
                  {COMPANY_INFO.about.vision && (
                    <div className="border border-[#D5DCE4] bg-white p-5">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0B2239]">
                        Vision
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {COMPANY_INFO.about.vision}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Confirmed Brand Portfolio & Pre-Dispatch Policy */}
              <div className="mt-6 border border-[#D5DCE4] border-l-4 border-l-[#E86400] bg-[#F6F7F9] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]">
                  Supported CNC &amp; Automation Brand Portfolio
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {COMPANY_INFO.confirmedBrands.map((brand) => {
                    const filterBrand = brand === 'Mitsubishi Electric' ? 'Mitsubishi' : brand;
                    return (
                      <Link
                        key={brand}
                        to={`/products?brand=${encodeURIComponent(filterBrand)}`}
                        className="border border-[#CBD5E1] bg-white px-3 py-1 text-xs font-semibold text-[#0B2239] transition-colors hover:border-[#0B2239]"
                      >
                        {brand}
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-4 space-y-1.5 border-t border-[#D5DCE4] pt-3.5 text-xs leading-relaxed text-[#475569]">
                  <p>{COMPANY_INFO.repairPolicies.testing}</p>
                  <p>{COMPANY_INFO.repairPolicies.warranty}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="border border-[#D5DCE4] bg-[#F6F7F9] p-2">
                <img
                  src={MEDIA.cncFacility.src}
                  alt={MEDIA.cncFacility.alt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="border border-[#D5DCE4] bg-white p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]">
                  Core Business Activities
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {COMPANY_INFO.businessActivities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-2 text-sm text-[#0B2239]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Product Sourcing Approach */}
      <section className="bg-[#F6F7F9] py-14 sm:py-18">
        <Container>
          <SectionHeader
            eyebrow="Procurement Model"
            title="Multi-Source Component Sourcing Approach"
            description="We do not claim OEM exclusivity or act as a machine manufacturer. Instead, we maintain flexible multi-supplier sourcing across India tailored to real machine requirements."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMPANY_INFO.sourcingApproach.map((item, idx) => (
              <div key={item.title} className="border border-[#D5DCE4] bg-white p-6">
                <span className="font-mono text-xs font-semibold text-[#E86400]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0B2239]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Service Capabilities & Values */}
      <section className="border-t border-[#D5DCE4] bg-white py-14 sm:py-18">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Operating Values"
                title="Standards Guiding Every Enquiry & Service Job"
                description="Built on straightforward technical communication and verified part compatibility."
              />
              <div className="mt-6 border border-[#D5DCE4] bg-[#F6F7F9] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0B2239]">
                  Independent Supplier Disclosure
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {COMPANY_INFO.legalNote}
                </p>
                {(COMPANY_INFO.legal.gstin ||
                  COMPANY_INFO.legal.udyam ||
                  COMPANY_INFO.legal.partnershipRegistration) && (
                  <dl className="mt-4 space-y-1.5 border-t border-[#D5DCE4] pt-3 font-mono text-xs text-[#0B2239]">
                    {COMPANY_INFO.legal.gstin && (
                      <div>
                        <dt className="inline text-[#64748B]">GSTIN: </dt>
                        <dd className="inline">{COMPANY_INFO.legal.gstin}</dd>
                      </div>
                    )}
                    {COMPANY_INFO.legal.udyam && (
                      <div>
                        <dt className="inline text-[#64748B]">Udyam: </dt>
                        <dd className="inline">{COMPANY_INFO.legal.udyam}</dd>
                      </div>
                    )}
                    {COMPANY_INFO.legal.partnershipRegistration && (
                      <div>
                        <dt className="inline text-[#64748B]">Registration: </dt>
                        <dd className="inline">{COMPANY_INFO.legal.partnershipRegistration}</dd>
                      </div>
                    )}
                  </dl>
                )}
              </div>
            </div>

            <div className="divide-y divide-[#D5DCE4] border-y border-[#D5DCE4] lg:col-span-7">
              {COMPANY_INFO.values.map((val) => (
                <div key={val.code} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                  <div className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="font-mono text-xs font-semibold text-[#E86400]">
                      {val.code}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#0B2239]">
                      {val.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#475569] sm:col-span-7">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Target Industries Summary */}
          <div className="mt-14 border-t border-[#D5DCE4] pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#475569]">
                  Customer Segments
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#0B2239]">
                  Target Industrial Sectors
                </h2>
              </div>
              <Link
                to="/industries"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B2239] underline decoration-[#E86400] decoration-2 underline-offset-4"
              >
                <span>View Detailed Industry Scope</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {industries.map((ind) => (
                <div
                  key={ind.id}
                  className="border border-[#D5DCE4] bg-[#F6F7F9] px-4 py-3.5 text-sm font-semibold text-[#0B2239]"
                >
                  {ind.name}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
