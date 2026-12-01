import { Link } from 'react-router-dom';
import { AlertCircle, MapPin, ArrowRight, Phone, Mail } from 'lucide-react';
import Container from '../../components/common/Container';
import SectionHeader from '../../components/common/SectionHeader';
import PageMeta from '../../components/common/PageMeta';
import PageBanner from '../../components/common/PageBanner';
import Reveal from '../../components/common/Reveal';
import ServiceBlock from '../../components/services/ServiceBlock';
import { getServices } from '../../services/catalogService';
import { SERVICE_POLICY_BANNER } from '../../data/services';
import { COMPANY_INFO, CONTACT_CONFIG } from '../../data/company';

export default function ServicesPage() {
  const services = getServices();

  return (
    <>
      <PageMeta
        title="CNC & VMC Repair and Maintenance Services | ASU Automations — Pune & Maharashtra"
        description="On-site CNC and VMC troubleshooting in Pune & Pimpri-Chinchwad plus Maharashtra courier repair support for Fanuc, Siemens, Mitsubishi Electric, and Yaskawa drives, motors, HMIs, and control cards."
        keywords="CNC repair Pune, VMC maintenance Pimpri-Chinchwad, servo drive repair Maharashtra, spindle motor repair, HMI repair, bench testing"
      />

      <PageBanner
        eyebrow="Technical Services & Maintenance"
        title="CNC & VMC Repair and Maintenance Solutions"
        description="Structured troubleshooting, electrical and drive diagnostics, spindle maintenance support, and preventive machine inspections on-site across Pune & Pimpri-Chinchwad, along with send-in courier repair support across Maharashtra."
      />

      {/* Assessment Policy Banner */}
      <section className="border-b border-[#D5DCE4] bg-white py-6">
        <Container>
          <div className="flex flex-col justify-between gap-4 border border-[#D5DCE4] border-l-4 border-l-[#E86400] bg-[#F6F7F9] p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E86400]" />
              <div>
                <h2 className="font-display text-base font-bold text-[#0B2239]">
                  {SERVICE_POLICY_BANNER.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                  {SERVICE_POLICY_BANNER.description}
                </p>
              </div>
            </div>
            <Link
              to="/contact?type=service"
              className="inline-flex shrink-0 items-center gap-2 bg-[#0B2239] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1A3A5C]"
            >
              <span>Log Service Enquiry</span>
              <ArrowRight className="h-4 w-4 text-[#E86400]" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 5 Core Service Blocks */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="space-y-8">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <ServiceBlock service={service} reverse={index % 2 === 1} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Regional Coverage & Service Desk Contact */}
      <section className="border-t border-[#D5DCE4] bg-[#F6F7F9] py-14">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Regional Field Support"
                title="Service Coverage Across Pune & Pimpri-Chinchwad"
                description="On-site machine troubleshooting and preventive inspections are focused within Pune, PCMC, and surrounding MIDC industrial areas so response logistics remain practical."
              />
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {COMPANY_INFO.serviceCoverage.map((zone) => (
                  <div
                    key={zone}
                    className="flex items-center gap-2.5 border border-[#D5DCE4] bg-white px-4 py-3 text-sm font-medium text-[#0B2239]"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#E86400]" />
                    <span>{zone}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2 border border-[#D5DCE4] bg-white p-4 text-xs leading-relaxed text-[#475569]">
                <p>
                  <strong className="text-[#0B2239]">Maharashtra Courier Repair:</strong>{' '}
                  {COMPANY_INFO.courierRepairCoverage}
                </p>
                <p>
                  <strong className="text-[#0B2239]">Testing &amp; Warranty Policy:</strong>{' '}
                  {COMPANY_INFO.repairPolicies.testing} {COMPANY_INFO.repairPolicies.warranty}
                </p>
              </div>
            </div>

            <div className="border border-[#0B2239] bg-[#0B2239] p-7 text-white lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E86400]">
                Service Coordination Desk
              </p>
              <h3 className="mt-2 font-display text-xl font-bold">
                Schedule Technical Assessment
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                Share your machine type, CNC controller, alarm codes, and plant location to confirm
                diagnostic availability.
              </p>

              <div className="mt-5 space-y-2.5 border-t border-white/15 pt-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {(CONTACT_CONFIG.phones || [CONTACT_CONFIG.phone]).map((p) => (
                      <a
                        key={p.hrefValue}
                        href={`tel:${p.hrefValue}`}
                        className="text-white hover:underline"
                      >
                        {p.department ? `${p.department}: ${p.display}` : p.display}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#E86400]" />
                  <a
                    href={`mailto:${CONTACT_CONFIG.email.address}`}
                    className="text-white hover:underline"
                  >
                    {CONTACT_CONFIG.email.display}
                  </a>
                </div>
              </div>

              <Link
                to="/contact?type=service"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0B2239] hover:bg-[#ECEFF3]"
              >
                <span>Open Service Enquiry Form</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
