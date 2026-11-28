import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import type { PageId } from '../data/plumbingData';
import { BUSINESS_INFO } from '../data/plumbingData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: PageId) => {
    onNavigate(page);
  };

  return (
    <footer className="bg-[#0B1E36] text-slate-300 border-t border-[#132D4E] pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Concept Transparency */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5 text-white">
              <svg
                width="26"
                height="26"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0"
                aria-hidden="true"
              >
                <rect width="28" height="28" rx="6" fill="#132D4E" />
                <path
                  d="M8.5 9.5L14 19.5L19.5 9.5"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="14" cy="9.5" r="2" fill="#0EA5E9" />
              </svg>
              <span className="font-display text-lg font-bold tracking-tight">
                {BUSINESS_INFO.name}
              </span>
            </div>
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-md">
              Local plumbing services based in Didsbury, Manchester. Designed as a clean,
              conversion-focused website proposal demonstrating structure, service presentation,
              and local search visibility.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              Notice: Service categories, illustrative gallery photography, and unconfirmed business
              profile placeholders remain subject to final verification with the business owner.
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('home');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('services');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Proposed Services
                </a>
              </li>
              <li>
                <a
                  href="#our-work"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('our-work');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Our Work (Illustrative)
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('about');
                  }}
                  className="hover:text-white transition-colors"
                >
                  About the Business
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('contact');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Contact &amp; Quote Request
                </a>
              </li>
            </ul>
          </div>

          {/* Verified Business Details */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Business Contact Details
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0EA5E9] mt-0.5 shrink-0" aria-hidden="true" />
                <address className="not-italic text-slate-300 leading-relaxed">
                  {BUSINESS_INFO.streetAddress}
                  <br />
                  {BUSINESS_INFO.area}, {BUSINESS_INFO.city}, {BUSINESS_INFO.postcode}
                  <br />
                  {BUSINESS_INFO.country}
                </address>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#0EA5E9] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-white font-medium hover:text-[#0EA5E9] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0EA5E9] hover:text-sky-300 transition-colors"
                >
                  <span>View Google Maps Listing</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. Website Concept Proposal for
            Didsbury, Manchester.
          </p>
          <p className="tabular-nums">
            Verified Listing: {BUSINESS_INFO.area}, {BUSINESS_INFO.city} {BUSINESS_INFO.postcode}
          </p>
        </div>
      </div>
    </footer>
  );
}
