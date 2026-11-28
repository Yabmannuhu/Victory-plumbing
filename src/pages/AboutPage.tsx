import { MapPin, Phone, ArrowRight, FileEdit, CheckCircle2 } from 'lucide-react';
import { ABOUT_PLACEHOLDERS, BUSINESS_INFO, type PageId } from '../data/plumbingData';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0B1E36] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-sm font-medium text-[#0EA5E9]">
            Company Profile · {BUSINESS_INFO.area}, {BUSINESS_INFO.city}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl text-balance">
            About Victory Plumbing Services
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            A transparent company overview built strictly around verified business details, with
            clearly labelled placeholders for information awaiting confirmation from the owner.
          </p>
        </div>
      </section>

      {/* Verified Company Introduction */}
      <section className="py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-medium text-[#0284C7]">Verified Business Information</p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0B1E36] text-balance">
                  Local Plumbing Services in Didsbury, Manchester
                </h2>
              </div>

              <p className="text-base text-slate-600 leading-relaxed">
                Victory Plumbing Services is a local plumbing business registered at{' '}
                {BUSINESS_INFO.fullAddress}. Prospective customers looking to discuss domestic
                plumbing work or request a quotation can make direct contact by telephone on{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-[#0284C7] hover:underline tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                .
              </p>

              <p className="text-base text-slate-600 leading-relaxed">
                To maintain complete factual integrity during this website proposal stage, no
                founding history, team size, accreditations, insurance claims, or customer reviews
                have been fabricated. Every unconfirmed detail is clearly structured below ready to
                be updated with the business owner&apos;s verified facts.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-xl bg-[#F7F7F5] border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0284C7]">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>Confirmed Location</span>
                  </div>
                  <p className="text-sm font-medium text-[#0B1E36] leading-relaxed">
                    {BUSINESS_INFO.streetAddress}
                    <br />
                    {BUSINESS_INFO.area}, {BUSINESS_INFO.city}, {BUSINESS_INFO.postcode}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#F7F7F5] border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0284C7]">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Confirmed Telephone</span>
                  </div>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-block text-base font-bold text-[#0B1E36] hover:text-[#0284C7] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <p className="text-xs text-slate-500">Category: {BUSINESS_INFO.category}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <figure className="flex-1 flex flex-col rounded-xl overflow-hidden border border-slate-200 bg-[#F7F7F5]">
                <div className="flex-1 min-h-[280px] overflow-hidden">
                  <ImageWithFallback
                    src="/src/assets/images/work_cloakroom_basin_1795882476904.jpg"
                    alt="Illustrative contemporary cloakroom basin installation"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3 text-xs text-slate-500 bg-white border-t border-slate-200">
                  Illustrative interior photography · Ready to replace with company photos
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Editable Placeholders Section */}
      <section className="py-16 lg:py-20 bg-[#F7F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-sm font-medium text-[#0284C7]">
              Proposal Checklist · Awaiting Owner Input
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0B1E36] text-balance">
              Editable Profile Placeholders
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Before publishing the live website, these five sections should be populated with
              verified information supplied directly by Victory Plumbing Services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_PLACEHOLDERS.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-lg font-bold text-[#0B1E36]">{item.field}</h3>
                  <FileEdit className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
                </div>
                <p className="text-xs font-medium text-amber-800">{item.statusLabel}</p>
                <p className="text-sm text-slate-700 bg-[#F7F7F5] border border-dashed border-slate-300 rounded-lg p-3.5 leading-relaxed">
                  {item.placeholderCopy}
                </p>
                <p className="text-xs text-slate-500 flex items-start gap-1.5 leading-relaxed">
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#0284C7] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item.guidanceNote}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#0B1E36] text-white rounded-xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-bold">
                Want to Confirm Details or Request a Quote?
              </h3>
              <p className="text-sm text-slate-300">
                Get in touch directly with Victory Plumbing Services in Didsbury.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1E36] bg-white hover:bg-slate-100 rounded-lg transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0EA5E9] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Go to Contact Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
