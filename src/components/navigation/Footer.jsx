import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, MessageSquare, ArrowUpRight } from 'lucide-react';
import Container from '../common/Container';
import { COMPANY_INFO, CONTACT_CONFIG } from '../../data/company';
import { FOOTER_QUICK_LINKS, FOOTER_CATEGORY_LINKS } from '../../data/navigation';
import { MEDIA } from '../../assets/media';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1A3A5C] bg-[#0B2239] text-[#CBD5E1]">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Positioning */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-block border border-white/15 border-l-4 border-l-[#E86400] bg-white px-4 py-2.5 transition-opacity hover:opacity-95"
            >
              <img
                src={MEDIA.logo.src}
                alt={MEDIA.logo.alt}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#E2E8F0]">
              {COMPANY_INFO.tagline}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[#94A3B8]">
              {COMPANY_INFO.supplyScope} On-site CNC/VMC repair and maintenance support across
              Pune and Pimpri-Chinchwad, plus courier repair coverage across Maharashtra.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-[#CBD5E1] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Catalog Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Spare Parts
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_CATEGORY_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-[#CBD5E1] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
                <div>
                  <span className="block text-white">
                    {CONTACT_CONFIG.address.city}, {CONTACT_CONFIG.address.state}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[#94A3B8]">
                    {CONTACT_CONFIG.address.line1}, {CONTACT_CONFIG.address.city},{' '}
                    {CONTACT_CONFIG.address.state} {CONTACT_CONFIG.address.postalCode}
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E86400]" />
                <div className="flex flex-col gap-1">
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
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E86400]" />
                <a
                  href={`mailto:${CONTACT_CONFIG.email.address}`}
                  className="text-white hover:underline break-all"
                >
                  {CONTACT_CONFIG.email.display}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <MessageSquare className="h-4 w-4 shrink-0 text-[#E86400]" />
                <a
                  href={`https://wa.me/${CONTACT_CONFIG.whatsapp.number.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:underline"
                >
                  WhatsApp: {CONTACT_CONFIG.whatsapp.display}
                </a>
              </li>
            </ul>

            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-1.5 border border-white/25 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#0B2239]"
            >
              <span>Enquiry Desk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-[#1A3A5C] pt-6">
          <p className="text-xs leading-relaxed text-[#94A3B8]">{COMPANY_INFO.legalNote}</p>
          <div className="mt-4 flex flex-col justify-between gap-2 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
            <p>
              &copy; {currentYear} {COMPANY_INFO.name}. {CONTACT_CONFIG.address.city},{' '}
              {CONTACT_CONFIG.address.state}, {CONTACT_CONFIG.address.country}.
            </p>
            <p>{CONTACT_CONFIG.businessHours.display}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
