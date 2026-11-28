import { MapPin, Phone, ExternalLink, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data/plumbingData';

interface LocationSectionProps {
  onRequestQuote?: () => void;
}

export function LocationSection({ onRequestQuote }: LocationSectionProps) {
  const mapEmbedSrc = `https://maps.google.com/maps?q=${BUSINESS_INFO.coordinates.lat},${BUSINESS_INFO.coordinates.lng}&z=15&output=embed`;

  return (
    <section
      aria-labelledby="location-heading"
      className="py-16 lg:py-24 bg-[#F7F7F5] border-y border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#0284C7]">
                Didsbury &amp; South Manchester
              </p>
              <h2
                id="location-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E36] text-balance"
              >
                Based in Didsbury, Serving Local Homes
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Victory Plumbing Services operates from St James&apos;s Court in Didsbury,
                Manchester (M20 2SD). Call directly to discuss jobs across Didsbury and nearby
                South Manchester neighbourhoods:
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-[#0B1E36] font-medium pt-1">
                <li>· Didsbury Village</li>
                <li>· West Didsbury</li>
                <li>· East Didsbury</li>
                <li>· Withington</li>
                <li>· Chorlton</li>
                <li>· Burnage</li>
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#0284C7] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#0B1E36]">
                    Registered Business Address
                  </h3>
                  <address className="not-italic text-sm text-slate-600 mt-1 leading-relaxed">
                    {BUSINESS_INFO.streetAddress}
                    <br />
                    {BUSINESS_INFO.area}, {BUSINESS_INFO.city}, {BUSINESS_INFO.postcode}
                    <br />
                    {BUSINESS_INFO.country}
                  </address>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#0284C7] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#0B1E36]">
                    Direct Telephone
                  </h3>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-block mt-1 text-base font-semibold text-[#0B1E36] hover:text-[#0284C7] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0B1E36] hover:bg-[#132D4E] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 text-[#0EA5E9]" aria-hidden="true" />
                  <span>Google Maps Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                </a>
                {onRequestQuote && (
                  <button
                    type="button"
                    onClick={onRequestQuote}
                    className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#0B1E36] bg-[#F7F7F5] hover:bg-[#EFEFED] border border-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Request a Quote
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                title="Victory Plumbing Services Location in Didsbury, Manchester"
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-sm border border-slate-200 rounded-lg px-4 py-3 shadow-sm flex items-center justify-between gap-4">
                <div>
                  <p className="font-display text-xs font-bold text-[#0B1E36]">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="text-xs text-slate-600 tabular-nums">
                    Didsbury, Manchester · {BUSINESS_INFO.postcode}
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] whitespace-nowrap shrink-0"
                >
                  Open Map
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
