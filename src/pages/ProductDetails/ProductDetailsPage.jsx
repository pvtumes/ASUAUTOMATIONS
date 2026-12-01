import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Wrench, Info } from 'lucide-react';
import Container from '../../components/common/Container';
import PageMeta from '../../components/common/PageMeta';
import StatusBadge from '../../components/common/StatusBadge';
import ProductSpecsTable from '../../components/products/ProductSpecsTable';
import ProductCard from '../../components/products/ProductCard';
import {
  getProductBySlug,
  getCategoryById,
  getRelatedProducts,
} from '../../services/catalogService';
import { getAvailabilityMeta } from '../../utils/formatters';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [slug]);

  if (!product) {
    return (
      <>
        <PageMeta title="Product Not Found | ASU Automations" />
        <section className="py-20">
          <Container>
            <div className="max-w-xl border border-[#D5DCE4] border-l-4 border-l-[#E86400] bg-[#F6F7F9] p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-[#475569]">
                Catalog Entry Not Found
              </p>
              <h1 className="mt-2 font-display text-2xl font-bold text-[#0B2239]">
                Requested Spare Part Entry Does Not Exist
              </h1>
              <p className="mt-3 text-sm text-[#475569]">
                The product identifier may have changed or been updated. Return to the full spare
                parts catalog or submit a direct part-number quotation enquiry.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 bg-[#0B2239] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Catalog</span>
                </Link>
                <Link
                  to="/contact?type=product"
                  className="inline-flex items-center gap-2 border border-[#0B2239] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B2239]"
                >
                  <span>Request Part Quotation</span>
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </>
    );
  }

  const category = getCategoryById(product.category);
  const availability = getAvailabilityMeta(product.availability);
  const relatedProducts = getRelatedProducts(product, 3);
  const images = product.images || [];
  const imageAlts = product.imageAlts || [];
  const activeImage = images[selectedImageIdx] || images[0];
  const activeAlt = imageAlts[selectedImageIdx] || product.name;

  const quoteHref = `/contact?type=product&product=${encodeURIComponent(
    product.name
  )}&partNumber=${encodeURIComponent(product.partNumber || '')}`;

  return (
    <>
      <PageMeta
        title={`${product.name} (${product.partNumber}) | ASU Automations Catalog`}
        description={product.description}
        keywords={`${product.name}, ${product.partNumber}, ${product.brand}, CNC spare parts, ASU Automations Pune`}
      />

      {/* Breadcrumb Bar */}
      <div className="border-b border-[#D5DCE4] bg-[#F6F7F9] py-3.5">
        <Container>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs">
            <Link to="/" className="text-[#475569] hover:text-[#0B2239]">
              Home
            </Link>
            <span className="text-[#94A3B8]">/</span>
            <Link to="/products" className="text-[#475569] hover:text-[#0B2239]">
              Products
            </Link>
            {category && (
              <>
                <span className="text-[#94A3B8]">/</span>
                <Link
                  to={`/products?category=${category.id}`}
                  className="text-[#475569] hover:text-[#0B2239]"
                >
                  {category.shortName}
                </Link>
              </>
            )}
            <span className="text-[#94A3B8]">/</span>
            <span className="font-semibold text-[#0B2239]">{product.name}</span>
          </nav>
        </Container>
      </div>

      {/* Product Main Layout */}
      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Image Gallery */}
            <div className="lg:col-span-6">
              <div className="border border-[#D5DCE4] bg-[#F6F7F9] p-2">
                <div className="aspect-[4/3] w-full overflow-hidden bg-white">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeImage}
                      src={activeImage}
                      alt={activeAlt}
                      initial={{ opacity: 0, scale: 0.99 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className={`h-full w-full ${
                        product.isStudioPhoto ? 'object-contain p-4' : 'object-cover'
                      }`}
                    />
                  </AnimatePresence>
                </div>
              </div>

              {images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-3">
                  {images.map((imgSrc, idx) => (
                    <button
                      key={`${product.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                      className={`aspect-[4/3] overflow-hidden border p-0.5 transition-colors ${
                        selectedImageIdx === idx
                          ? 'border-[#E86400] ring-1 ring-[#E86400]'
                          : 'border-[#D5DCE4] bg-white hover:border-[#0B2239]'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={imageAlts[idx] || `${product.name} view ${idx + 1}`}
                        className={`h-full w-full bg-white ${
                          product.isStudioPhoto ? 'object-contain p-1' : 'object-cover'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-4 flex items-start gap-2.5 border border-[#D5DCE4] bg-[#F6F7F9] p-3.5 text-xs leading-relaxed text-[#475569]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
                <span>
                  Exact part revision, firmware, and mounting compatibility are verified against
                  your machine nameplate and part number prior to quotation confirmation.
                </span>
              </div>
            </div>

            {/* Right Product Information */}
            <div className="lg:col-span-6">
              {category && (
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#E86400]">
                  {category.name}
                </p>
              )}

              <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B2239] sm:text-3xl">
                {product.name}
              </h1>

              <div className="mt-4 grid grid-cols-1 gap-3 border-y border-[#ECEFF3] py-4 sm:grid-cols-2">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Reference Part Number
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-semibold text-[#0B2239]">
                    {product.partNumber || 'Confirmed on Enquiry'}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Brand / Reference Make
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold text-[#0B2239]">
                    {product.brand || 'Multi-Make Sourcing'}
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <StatusBadge tone={availability.tone}>{availability.label}</StatusBadge>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#334155]">
                {product.description}
              </p>

              {/* Compatibility */}
              {product.compatibility && product.compatibility.length > 0 && (
                <div className="mt-6">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]">
                    Typical Machine Compatibility
                  </h2>
                  <ul className="mt-2.5 space-y-2">
                    {product.compatibility.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#0B2239]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Actions */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={quoteHref}
                  className="inline-flex items-center gap-2 bg-[#0B2239] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#1A3A5C]"
                >
                  <FileText className="h-4 w-4 text-[#E86400]" />
                  <span>Request Quotation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact?type=service"
                  className="inline-flex items-center gap-2 border border-[#0B2239] bg-white px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B2239] transition-colors hover:bg-[#F6F7F9]"
                >
                  <Wrench className="h-4 w-4" />
                  <span>Need Repair / Diagnostics?</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div className="mt-12">
            <ProductSpecsTable specifications={product.specifications} />
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16 border-t border-[#D5DCE4] pt-12">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-bold text-[#0B2239]">
                  Related Spare Categories &amp; Entries
                </h2>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#0B2239] underline decoration-[#E86400] decoration-2 underline-offset-4"
                >
                  <span>All Products</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {relatedProducts.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
