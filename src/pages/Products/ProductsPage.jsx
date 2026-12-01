import { Link } from 'react-router-dom';
import { Info, ArrowRight, FileText } from 'lucide-react';
import Container from '../../components/common/Container';
import PageMeta from '../../components/common/PageMeta';
import PageBanner from '../../components/common/PageBanner';
import ProductFilters from '../../components/products/ProductFilters';
import ProductCard from '../../components/products/ProductCard';
import { useProductFilters } from '../../hooks/useProductFilters';

export default function ProductsPage() {
  const {
    query,
    category,
    brand,
    categories,
    manufacturers,
    filteredProducts,
    updateFilter,
    resetFilters,
  } = useProductFilters();

  const customPartEnquiryHref = query
    ? `/contact?type=product&partNumber=${encodeURIComponent(query)}`
    : '/contact?type=product';

  return (
    <>
      <PageMeta
        title="CNC & VMC Spare Parts Catalog | ASU Automations — Pune"
        description="Search 28 CNC and VMC machine spare parts across Fanuc, Siemens, Mitsubishi Electric, and Yaskawa systems by component name, category, or part number."
        keywords="CNC spare parts catalog, Fanuc A06B servo drive, Siemens Sinamics S120, Mitsubishi GOT HMI, Yaskawa motor, Pune CNC spares"
      />

      <PageBanner
        eyebrow="Digital Spare Parts Catalog"
        title="CNC & VMC Machine Spare Parts"
        description="Filter by component division, reference make, or search by part number. ASU Automations sources CNC/VMC mechanical, electrical, spindle, and control spares across India on an enquiry-verified basis."
      />

      {/* Main Catalog Workspace */}
      <section className="py-10 sm:py-14">
        <Container>
          {/* Availability & Sourcing Notice */}
          <div className="mb-6 flex items-start gap-3 border border-[#D5DCE4] border-l-4 border-l-[#E86400] bg-[#F6F7F9] p-4 text-xs leading-relaxed text-[#334155]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
            <div>
              <strong className="font-semibold text-[#0B2239]">
                Enquiry-Verified Sourcing &amp; Compatibility:
              </strong>{' '}
              ASU Automations sources CNC/VMC spare parts across multiple manufacturers and
              suppliers in India. Stock availability, hardware revision matching, and quotation
              pricing are confirmed individually upon enquiry.
            </div>
          </div>

          <ProductFilters
            query={query}
            category={category}
            brand={brand}
            categories={categories}
            manufacturers={manufacturers}
            totalCount={filteredProducts.length}
            onUpdateFilter={updateFilter}
            onReset={resetFilters}
          />

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-[#D5DCE4] bg-[#F6F7F9] p-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#475569]">
                No Matching Catalog Entries
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#0B2239]">
                Need us to source a specific part number?
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-[#475569]">
                Our sourcing extends across many OEM part numbers and industrial makes beyond the
                listed catalog items. Submit your exact part number for a direct sourcing check.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to={customPartEnquiryHref}
                  className="inline-flex items-center gap-2 bg-[#0B2239] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#1A3A5C]"
                >
                  <FileText className="h-4 w-4 text-[#E86400]" />
                  <span>Enquire for Part Number</span>
                </Link>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="border border-[#0B2239] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B2239] hover:bg-[#ECEFF3]"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          )}

          {/* Direct Sourcing Banner */}
          <div className="mt-12 flex flex-col justify-between gap-5 border border-[#D5DCE4] border-l-4 border-l-[#0B2239] bg-[#F6F7F9] p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B2239]">
                Have an OEM Part Number Not Listed Here?
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Send your machine model, nameplate photo, or part code to check sourcing options
                and dispatch lead times.
              </p>
            </div>
            <Link
              to="/contact?type=product"
              className="inline-flex shrink-0 items-center gap-2 bg-[#0B2239] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1A3A5C]"
            >
              <span>Submit Part Enquiry</span>
              <ArrowRight className="h-4 w-4 text-[#E86400]" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
