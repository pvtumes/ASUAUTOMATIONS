import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Wrench,
  PackageSearch,
  CheckCircle2,
  MapPin,
  FileText,
} from 'lucide-react';
import Container from '../../components/common/Container';
import SectionHeader from '../../components/common/SectionHeader';
import Reveal from '../../components/common/Reveal';
import PageMeta from '../../components/common/PageMeta';
import ProductCard from '../../components/products/ProductCard';
import { MEDIA } from '../../assets/media';
import { COMPANY_INFO, CONTACT_CONFIG } from '../../data/company';
import {
  getCategories,
  getFeaturedProducts,
  getServices,
  getIndustries,
} from '../../services/catalogService';

export default function HomePage() {
  const categories = getCategories();
  const featuredProducts = getFeaturedProducts(6);
  const services = getServices();
  const industries = getIndustries();

  const [activeServiceId, setActiveServiceId] = useState(services[0]?.id);
  const activeService = services.find((s) => s.id === activeServiceId) || services[0];

  return (
    <>
      <PageMeta
        title="ASU Automations | CNC & VMC Spare Parts and Maintenance Solutions — Pimpri-Chinchwad, Pune"
        description="Pimpri-Chinchwad, Pune-based independent CNC and VMC spare-parts supplier and repair solutions provider supporting Fanuc, Siemens, Mitsubishi Electric, and Yaskawa systems across Maharashtra and India."
        keywords="ASU Automations, CNC spare parts Pune, VMC spares Pimpri-Chinchwad, Fanuc, Siemens, Mitsubishi Electric, Yaskawa, CNC repair Maharashtra"
      />

      {/* 1. ARCHITECTURAL INDUSTRIAL HERO */}
      <section className="border-b border-[#D5DCE4] bg-[#F6F7F9]">
        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Typographic Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#E86400]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#475569]">
                  {CONTACT_CONFIG.address.city}, {CONTACT_CONFIG.address.state} · {COMPANY_INFO.brandingTagline}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B2239] sm:text-4xl lg:text-[46px]">
                {COMPANY_INFO.tagline}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
                ASU Automations sources CNC and VMC machine spares across India for Fanuc,
                Siemens, Mitsubishi Electric, and Yaskawa systems, and delivers on-site
                troubleshooting in Pune &amp; Pimpri-Chinchwad plus courier repair across
                Maharashtra.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 bg-[#0B2239] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#1A3A5C]"
                >
                  <PackageSearch className="h-4 w-4 text-[#E86400]" />
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 border border-[#0B2239] bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B2239] transition-colors hover:bg-[#ECEFF3]"
                >
                  <Wrench className="h-4 w-4" />
                  <span>Explore Services</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Clean Unobstructed Machine Photograph */}
            <motion.div
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="border border-[#D5DCE4] bg-white p-2 shadow-xs">
                <img
                  src={MEDIA.cncVmcHero.src}
                  alt={MEDIA.cncVmcHero.alt}
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </Container>

        {/* Bottom Capability Strip */}
        <div className="bg-[#0B2239] text-white">
          <Container>
            <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-4 sm:pr-6">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E86400]">
                  Spare Parts Supply
                </p>
                <p className="mt-1 text-sm font-medium text-[#F1F5F9]">
                  Multi-source procurement across India for CNC &amp; VMC components
                </p>
              </div>
              <div className="py-4 sm:px-6">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E86400]">
                  Repair &amp; Bench Testing
                </p>
                <p className="mt-1 text-sm font-medium text-[#F1F5F9]">
                  Servo drives, spindle units, HMIs, I/O cards &amp; power supplies tested pre-dispatch
                </p>
              </div>
              <div className="py-4 sm:pl-6">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E86400]">
                  Regional &amp; Courier Coverage
                </p>
                <p className="mt-1 text-sm font-medium text-[#F1F5F9]">
                  On-site in Pune &amp; PCMC · Courier repair support across Maharashtra
                </p>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* 2. BUSINESS INTRODUCTION */}
      <section className="border-b border-[#D5DCE4] bg-white py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <SectionHeader
                eyebrow="Company Overview"
                title="Built around machine uptime, part-number accuracy, and practical field support."
              />
              <div className="mt-6 border border-[#D5DCE4] bg-[#F6F7F9] p-1.5">
                <img
                  src={MEDIA.cncFacility.src}
                  alt={MEDIA.cncFacility.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.06} className="flex flex-col justify-center lg:col-span-7">
              <p className="text-base leading-relaxed text-[#1E293B] sm:text-lg">
                Manufacturing facilities and job shops run mixed fleets of CNC turning centers and
                vertical machining centers. Sourcing the exact replacement part—or isolating an
                intermittent drive, spindle, or electrical fault—requires technical accuracy rather
                than guesswork.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Based in Chinchwad, Pimpri-Chinchwad, ASU Automations sources industrial spares from
                multiple suppliers across India and supports workshops with on-site diagnostics and
                Maharashtra-wide courier repair for drives, motors, and control electronics.
              </p>

              {/* Confirmed Brand Portfolio (Clickable to filtered catalog) */}
              <div className="mt-7 border-t border-[#ECEFF3] pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]">
                  Confirmed Brand Support
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {COMPANY_INFO.confirmedBrands.map((brand) => {
                    const filterBrand = brand === 'Mitsubishi Electric' ? 'Mitsubishi' : brand;
                    return (
                      <Link
                        key={brand}
                        to={`/products?brand=${encodeURIComponent(filterBrand)}`}
                        className="border border-[#CBD5E1] bg-[#F6F7F9] px-3.5 py-1.5 text-xs font-semibold text-[#0B2239] transition-colors hover:border-[#0B2239] hover:bg-white"
                      >
                        {brand}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2239] underline decoration-[#E86400] decoration-2 underline-offset-4 hover:text-[#1A3A5C]"
                >
                  <span>Read About ASU Automations</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3. PRODUCT CATEGORIES */}
      <section className="bg-[#F6F7F9] py-16 lg:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Spare Parts Catalog"
              title="CNC & VMC Component Categories"
              description="Explore our six industrial spare-part divisions. Select any category to filter the catalog or initiate a part-number quotation."
            />
            <Link
              to="/products"
              className="inline-flex shrink-0 items-center gap-1.5 border border-[#0B2239] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B2239] transition-colors hover:bg-[#0B2239] hover:text-white"
            >
              <span>View Full Catalog</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, idx) => (
              <Reveal key={cat.id} delay={idx * 0.03}>
                <Link
                  to={`/products?category=${cat.id}`}
                  className="group flex h-full flex-col border border-[#D5DCE4] bg-white transition-colors hover:border-[#0B2239]"
                >
                  <div
                    className={`aspect-[16/9] w-full overflow-hidden border-b border-[#ECEFF3] ${
                      cat.isStudioPhoto ? 'bg-white p-4' : 'bg-[#0B2239]'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                        cat.isStudioPhoto ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-bold text-[#0B2239] group-hover:text-[#1A3A5C]">
                        {cat.name}
                      </h3>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#E86400]" />
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                      {cat.description}
                    </p>
                    <p className="mt-4 border-t border-[#ECEFF3] pt-3 text-xs text-[#64748B]">
                      {cat.typicalItems.join(' · ')}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. FEATURED PRODUCTS */}
      <section className="border-t border-[#D5DCE4] bg-white py-16 lg:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Featured Components"
              title="Featured CNC & VMC Spare Parts"
              description="Key servo drives, motors, CNC display units, spindle assemblies, ball screws, and encoders supplied across India. Stock availability and pricing are confirmed on enquiry."
            />
            <Link
              to="/products"
              className="inline-flex shrink-0 items-center gap-1.5 bg-[#0B2239] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1A3A5C]"
            >
              <span>Search All 28 Spares</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Container>
      </section>

      {/* 5. CNC/VMC REPAIR & MAINTENANCE SERVICES */}
      <section className="bg-[#0B2239] py-16 text-white lg:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              dark
              eyebrow="Field & Bench Maintenance"
              title="CNC & VMC Repair and Maintenance Services"
              description="On-site troubleshooting across Pune & Pimpri-Chinchwad plus courier repair support across Maharashtra. All serviced units are functionally tested before dispatch."
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-1.5 border border-white/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#0B2239]"
            >
              <span>All Service Capabilities</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 border border-white/15 bg-[#071728] lg:grid-cols-12">
            {/* Interactive Service Selector List */}
            <div className="divide-y divide-white/10 border-b border-white/15 lg:col-span-5 lg:border-b-0 lg:border-r">
              {services.map((srv) => {
                const isSelected = srv.id === activeService.id;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setActiveServiceId(srv.id)}
                    className={`relative flex w-full items-center justify-between gap-4 p-5 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#1A3A5C]/65 text-white'
                        : 'bg-transparent text-[#CBD5E1] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="home-service-indicator"
                        className="absolute inset-y-0 left-0 w-1 bg-[#E86400]"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="pl-1 font-display text-base font-bold">{srv.title}</span>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isSelected ? 'translate-x-1 text-[#E86400]' : 'text-[#94A3B8]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Service Preview Panel */}
            {activeService && (
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -6 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="flex h-full flex-col justify-between p-6 sm:p-8"
                  >
                    <div>
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                        <div className="sm:col-span-5">
                          <img
                            src={activeService.image}
                            alt={activeService.imageAlt}
                            loading="lazy"
                            className={`aspect-[4/3] w-full border border-white/15 ${
                              activeService.isStudioPhoto
                                ? 'bg-white object-contain p-3'
                                : 'object-cover'
                            }`}
                          />
                        </div>
                        <div className="sm:col-span-7">
                          <h3 className="font-display text-2xl font-bold text-white">
                            {activeService.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                            {activeService.detailedDescription}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-white/10 pt-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                          Common Faults &amp; Maintenance Needs
                        </p>
                        <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {activeService.typicalProblems.map((prob) => (
                            <li
                              key={prob}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[#E2E8F0]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E86400]" />
                              <span>{prob}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <p className="max-w-md text-xs text-[#94A3B8]">
                        {activeService.assessmentNote}
                      </p>
                      <Link
                        to={`/contact?type=service&service=${encodeURIComponent(activeService.title)}`}
                        className="inline-flex items-center gap-2 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0B2239] transition-colors hover:bg-[#ECEFF3]"
                      >
                        <span>Book Assessment</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 6. WHY CHOOSE ASU AUTOMATIONS (Asymmetric Editorial Index) */}
      <section className="border-b border-[#D5DCE4] bg-white py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Operating Principles"
                title="Why Manufacturing Teams Work With ASU Automations"
                description="Practical engineering support without inflated claims—focused on technical clarity, pre-dispatch testing, and responsive coordination."
              />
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
        </Container>
      </section>

      {/* 7. INDUSTRIES SERVED (Clean 2-Column Ruled Directory) */}
      <section className="bg-[#F6F7F9] py-16 lg:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Target Sectors"
              title="Industries & Machining Facilities Served"
              description="Supporting component procurement and machine reliability across manufacturing plants, job shops, and precision tool rooms."
            />
            <Link
              to="/industries"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B2239] underline decoration-[#E86400] decoration-2 underline-offset-4"
            >
              <span>Explore Industry Applications</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 border-t border-[#D5DCE4] md:grid-cols-2">
            {industries.map((ind) => (
              <Link
                key={ind.id}
                to="/industries"
                className="group flex items-start justify-between gap-4 border-b border-[#D5DCE4] py-5 transition-colors hover:bg-white/70"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B2239] group-hover:text-[#1A3A5C]">
                    {ind.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{ind.summary}</p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#E86400]" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. BUSINESS ENQUIRY CALL-TO-ACTION */}
      <section className="bg-white py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 border border-[#D5DCE4] border-l-4 border-l-[#E86400] bg-[#F6F7F9] lg:grid-cols-12">
            <div className="p-8 sm:p-10 lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#475569]">
                <MapPin className="h-3.5 w-3.5 text-[#E86400]" />
                <span>Chinchwad, Pimpri-Chinchwad · Pan-India Spares</span>
              </div>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#0B2239] sm:text-3xl">
                Need a Spare-Part Quotation or CNC/VMC Technical Support?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
                Submit a part number for sourcing availability or log a machine fault description
                to coordinate an on-site visit or courier repair.
              </p>
            </div>

            <div className="flex flex-col justify-center gap-3 border-t border-[#D5DCE4] bg-white p-8 lg:col-span-5 lg:border-l lg:border-t-0">
              <Link
                to="/contact?type=product"
                className="inline-flex items-center justify-between bg-[#0B2239] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#1A3A5C]"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText className="h-4 w-4 text-[#E86400]" />
                  <span>Request Spare-Part Quotation</span>
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact?type=service"
                className="inline-flex items-center justify-between border border-[#0B2239] bg-white px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B2239] transition-colors hover:bg-[#F6F7F9]"
              >
                <span className="inline-flex items-center gap-2">
                  <Wrench className="h-4 w-4" />
                  <span>Request Machine Repair / Service</span>
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
