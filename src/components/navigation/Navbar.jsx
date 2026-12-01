import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight, Phone, Mail } from 'lucide-react';
import { PRIMARY_NAV_LINKS } from '../../data/navigation';
import { COMPANY_INFO, CONTACT_CONFIG } from '../../data/company';
import { MEDIA } from '../../assets/media';
import Container from '../common/Container';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#D5DCE4] bg-white">
      {/* Top industrial contact strip */}
      <div className="bg-[#0B2239] text-[#E2E8F0]">
        <Container className="flex flex-wrap items-center justify-between gap-2 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-white">
              {CONTACT_CONFIG.address.city}, {CONTACT_CONFIG.address.state}
            </span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="hidden sm:inline text-[#CBD5E1]">
              Pan-India Spares Supply &amp; Maharashtra Repair Support
            </span>
          </div>

          <div className="flex items-center gap-4">
            {CONTACT_CONFIG.email.isConfigured && (
              <a
                href={`mailto:${CONTACT_CONFIG.email.address}`}
                className="hidden md:inline-flex items-center gap-1.5 text-[#CBD5E1] hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#E86400]" />
                <span>{CONTACT_CONFIG.email.display}</span>
              </a>
            )}
            {CONTACT_CONFIG.phone.isConfigured && (
              <a
                href={`tel:${CONTACT_CONFIG.phone.hrefValue}`}
                className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#CBD5E1] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#E86400]" />
                <span>{CONTACT_CONFIG.phone.display}</span>
              </a>
            )}
          </div>
        </Container>
      </div>

      {/* Main navigation bar */}
      <Container>
        <nav
          aria-label="Main navigation"
          className="flex h-[70px] items-center justify-between gap-6 lg:h-[76px]"
        >
          <Link to="/" className="flex items-center gap-3.5 py-1.5 shrink-0">
            <img
              src={MEDIA.logo.src}
              alt={MEDIA.logo.alt}
              className="h-11 w-auto object-contain sm:h-12 lg:h-[52px]"
            />
            <span className="hidden xl:block h-7 w-px bg-[#D5DCE4]" aria-hidden="true" />
            <span className="hidden xl:block text-[11px] font-semibold uppercase leading-tight tracking-[0.08em] text-[#475569]">
              {COMPANY_INFO.name}
              <br />
              <span className="font-normal text-[#64748B]">CNC / VMC Solutions</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex lg:items-center lg:gap-7">
            {PRIMARY_NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#0B2239] font-semibold'
                      : 'text-[#475569] hover:text-[#0B2239]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-bar"
                        className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#E86400]"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex lg:items-center">
            <Link
              to="/contact?type=product"
              className="inline-flex items-center gap-2 bg-[#0B2239] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1A3A5C]"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E86400]" />
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center border border-[#D5DCE4] p-2 text-[#0B2239] hover:bg-[#F6F7F9] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </Container>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[#D5DCE4] bg-white lg:hidden"
          >
            <Container className="py-4">
              <div className="flex flex-col divide-y divide-[#ECEFF3]">
                {PRIMARY_NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-3 text-sm font-medium ${
                        isActive ? 'text-[#0B2239] font-semibold' : 'text-[#475569]'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#94A3B8]" />
                  </NavLink>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <Link
                  to="/contact?type=product"
                  className="inline-flex items-center justify-center bg-[#0B2239] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
                >
                  Request Spare Quote
                </Link>
                <Link
                  to="/contact?type=service"
                  className="inline-flex items-center justify-center border border-[#0B2239] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B2239]"
                >
                  Request Machine Repair
                </Link>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Precision scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-[#E86400]"
      />
    </header>
  );
}
