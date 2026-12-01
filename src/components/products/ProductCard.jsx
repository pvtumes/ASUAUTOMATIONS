import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { getAvailabilityMeta } from '../../utils/formatters';
import { getCategoryById } from '../../services/catalogService';

export default function ProductCard({ product }) {
  const category = getCategoryById(product.category);
  const availability = getAvailabilityMeta(product.availability);
  const enquiryUrl = `/contact?type=product&product=${encodeURIComponent(
    product.name
  )}&partNumber=${encodeURIComponent(product.partNumber || '')}`;

  return (
    <motion.article
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="group flex h-full flex-col border border-[#D5DCE4] bg-white transition-colors hover:border-[#0B2239] hover:shadow-sm"
    >
      {/* Clean unobstructed product image */}
      <Link
        to={`/products/${product.slug}`}
        className={`block aspect-[16/10] w-full overflow-hidden border-b border-[#ECEFF3] ${
          product.isStudioPhoto ? 'bg-white p-4' : 'bg-[#F6F7F9]'
        }`}
      >
        <img
          src={product.images?.[0]}
          alt={product.imageAlts?.[0] || product.name}
          loading="lazy"
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
            product.isStudioPhoto ? 'object-contain' : 'object-cover'
          }`}
        />
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-[#E86400]">
            {category?.shortName || 'CNC Spare'}
          </span>
          <span className="font-mono text-[11px] text-[#64748B] truncate">
            {product.brand || 'Multi-Make'}
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#0B2239]">
          <Link
            to={`/products/${product.slug}`}
            className="transition-colors hover:text-[#1A3A5C]"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1 font-mono text-xs text-[#475569]">
          {product.partNumber || 'Part No. on Enquiry'}
        </p>

        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#475569]">
          {product.description}
        </p>

        <div className="mt-4 border-t border-[#ECEFF3] pt-3.5">
          <StatusBadge tone={availability.tone}>{availability.label}</StatusBadge>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              to={`/products/${product.slug}`}
              className="inline-flex items-center justify-center gap-1.5 border border-[#CBD5E1] px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#0B2239] transition-colors hover:border-[#0B2239] hover:bg-[#F6F7F9]"
            >
              <span>Details</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to={enquiryUrl}
              className="inline-flex items-center justify-center bg-[#0B2239] px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1A3A5C]"
            >
              Enquire
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
