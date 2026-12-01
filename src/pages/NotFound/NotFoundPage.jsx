import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Container from '../../components/common/Container';
import PageMeta from '../../components/common/PageMeta';

export default function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page Not Found | ASU Automations" />
      <section className="py-24">
        <Container>
          <div className="max-w-xl border border-[#D5DCE4] border-l-4 border-l-[#E86400] bg-[#F6F7F9] p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#475569]">
              404 — Route Not Found
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#0B2239]">
              The requested page could not be found.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Return to the ASU Automations homepage or browse the CNC/VMC spare parts catalog.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-[#0B2239] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#1A3A5C]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return Home</span>
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 border border-[#0B2239] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B2239] hover:bg-[#ECEFF3]"
              >
                <span>Browse Catalog</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
