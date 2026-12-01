import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageSquare, Clock, FileText, Wrench, Info } from 'lucide-react';
import Container from '../../components/common/Container';
import PageMeta from '../../components/common/PageMeta';
import PageBanner from '../../components/common/PageBanner';
import ProductEnquiryForm from '../../components/forms/ProductEnquiryForm';
import ServiceEnquiryForm from '../../components/forms/ServiceEnquiryForm';
import { COMPANY_INFO, CONTACT_CONFIG } from '../../data/company';

export default function ContactPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialType = searchParams.get('type') === 'service' ? 'service' : 'product';
  const [enquiryType, setEnquiryType] = useState(initialType);

  const defaultProductName = searchParams.get('product') || '';
  const defaultPartNumber = searchParams.get('partNumber') || '';
  const defaultServiceTitle = searchParams.get('service') || '';

  useEffect(() => {
    const paramType = searchParams.get('type');
    if (paramType === 'service' || paramType === 'product') {
      setEnquiryType(paramType);
    }
  }, [searchParams]);

  const handleTabSwitch = (nextType) => {
    setEnquiryType(nextType);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('type', nextType);
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <>
      <PageMeta
        title="Contact & Enquiry Desk | ASU Automations — Chinchwad, Pimpri-Chinchwad"
        description="Contact ASU Automations at Highway Towers, Chinchwad, Pimpri-Chinchwad or submit a CNC/VMC spare-part quotation or repair service enquiry."
        keywords="contact ASU Automations, Chinchwad CNC spares, Pimpri-Chinchwad VMC repair, asuautomations@gmail.com"
      />

      <PageBanner
        eyebrow="Enquiry & Quotation Desk"
        title="Contact ASU Automations"
        description="Select Product Quotation Enquiry for CNC/VMC spare parts or Repair Service Enquiry for troubleshooting, drive/spindle maintenance, and preventive support."
      />

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Contact Information Column */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-[#D5DCE4] bg-[#F6F7F9] p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]">
                  Business Contact Information
                </h2>

                <div className="mt-5 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
                    <div>
                      <p className="font-semibold text-[#0B2239]">{COMPANY_INFO.name}</p>
                      <p className="mt-0.5 leading-relaxed text-[#475569]">
                        {CONTACT_CONFIG.address.line1}, {CONTACT_CONFIG.address.city},{' '}
                        {CONTACT_CONFIG.address.state} {CONTACT_CONFIG.address.postalCode},{' '}
                        {CONTACT_CONFIG.address.country}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-[#D5DCE4] pt-4">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Phone Numbers
                      </p>
                      <div className="mt-1 flex flex-col gap-1">
                        {(CONTACT_CONFIG.phones || [CONTACT_CONFIG.phone]).map((p) => (
                          <a
                            key={p.hrefValue}
                            href={`tel:${p.hrefValue}`}
                            className="font-medium text-[#0B2239] hover:underline"
                          >
                            {p.department ? `${p.department}: ${p.display}` : p.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-[#D5DCE4] pt-4">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Email
                      </p>
                      <a
                        href={`mailto:${CONTACT_CONFIG.email.address}`}
                        className="mt-0.5 block font-medium text-[#0B2239] hover:underline"
                      >
                        {CONTACT_CONFIG.email.display}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-[#D5DCE4] pt-4">
                    <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        WhatsApp
                      </p>
                      <a
                        href={`https://wa.me/${CONTACT_CONFIG.whatsapp.number.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block font-medium text-[#0B2239] hover:underline"
                      >
                        {CONTACT_CONFIG.whatsapp.display}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-[#D5DCE4] pt-4">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Operating Hours
                      </p>
                      <div className="mt-1 space-y-0.5 text-sm font-medium text-[#0B2239]">
                        <p>{CONTACT_CONFIG.businessHours.weekdays}</p>
                        <p>{CONTACT_CONFIG.businessHours.sunday}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-[#D5DCE4] border-l-4 border-l-[#0B2239] bg-white p-5 text-xs leading-relaxed text-[#475569]">
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0B2239]" />
                  <div>
                    <p className="font-semibold text-[#0B2239]">
                      Direct Email &amp; WhatsApp Dispatch
                    </p>
                    <p className="mt-1">
                      Submitting either enquiry form delivers your request to{' '}
                      <span className="font-medium text-[#0B2239]">
                        {CONTACT_CONFIG.email.display}
                      </span>{' '}
                      and lets you share reference photos or videos directly via WhatsApp (
                      {CONTACT_CONFIG.whatsapp.display}).
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Interactive Enquiry Form Column */}
            <div className="lg:col-span-8">
              <div className="border border-[#D5DCE4] bg-white">
                {/* Form Type Switcher */}
                <div
                  role="tablist"
                  aria-label="Enquiry form type"
                  className="grid grid-cols-1 border-b border-[#D5DCE4] sm:grid-cols-2"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={enquiryType === 'product'}
                    onClick={() => handleTabSwitch('product')}
                    className={`relative flex items-center justify-center gap-2.5 px-5 py-4 text-xs font-bold uppercase tracking-wider transition-colors ${
                      enquiryType === 'product'
                        ? 'bg-[#0B2239] text-white'
                        : 'bg-[#F6F7F9] text-[#475569] hover:text-[#0B2239]'
                    }`}
                  >
                    {enquiryType === 'product' && (
                      <motion.span
                        layoutId="contact-tab-accent"
                        className="absolute inset-x-0 top-0 h-[3px] bg-[#E86400]"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      />
                    )}
                    <FileText className="h-4 w-4" />
                    <span>Product Quotation Enquiry</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={enquiryType === 'service'}
                    onClick={() => handleTabSwitch('service')}
                    className={`relative flex items-center justify-center gap-2.5 border-t border-[#D5DCE4] px-5 py-4 text-xs font-bold uppercase tracking-wider transition-colors sm:border-l sm:border-t-0 ${
                      enquiryType === 'service'
                        ? 'bg-[#0B2239] text-white'
                        : 'bg-[#F6F7F9] text-[#475569] hover:text-[#0B2239]'
                    }`}
                  >
                    {enquiryType === 'service' && (
                      <motion.span
                        layoutId="contact-tab-accent"
                        className="absolute inset-x-0 top-0 h-[3px] bg-[#E86400]"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      />
                    )}
                    <Wrench className="h-4 w-4" />
                    <span>Repair &amp; Service Enquiry</span>
                  </button>
                </div>

                {/* Form Panel */}
                <div className="p-6 sm:p-8">
                  <AnimatePresence mode="wait">
                    {enquiryType === 'product' ? (
                      <motion.div
                        key="product-form"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                      >
                        <div className="mb-6 border-b border-[#ECEFF3] pb-4">
                          <h2 className="font-display text-xl font-bold text-[#0B2239]">
                            Request Spare-Part Quotation
                          </h2>
                          <p className="mt-1 text-sm text-[#475569]">
                            Provide component details and part numbers so sourcing availability and
                            lead times can be verified accurately.
                          </p>
                        </div>
                        <ProductEnquiryForm
                          defaultProductName={defaultProductName}
                          defaultPartNumber={defaultPartNumber}
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="service-form"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                      >
                        <div className="mb-6 border-b border-[#ECEFF3] pb-4">
                          <h2 className="font-display text-xl font-bold text-[#0B2239]">
                            Request Machine Repair or Maintenance Assistance
                          </h2>
                          <p className="mt-1 text-sm text-[#475569]">
                            On-site across Pune &amp; Pimpri-Chinchwad and courier repair across
                            Maharashtra, subject to technical assessment.
                          </p>
                        </div>
                        <ServiceEnquiryForm defaultServiceTitle={defaultServiceTitle} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
