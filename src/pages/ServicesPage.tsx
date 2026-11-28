import { useState } from 'react';
import { Phone, ArrowRight, CheckCircle2, Info, Wrench } from 'lucide-react';
import { BUSINESS_INFO, PROPOSED_SERVICES, type PageId } from '../data/plumbingData';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface ServicesPageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('all');

  const visibleServices =
    selectedServiceId === 'all'
      ? PROPOSED_SERVICES
      : PROPOSED_SERVICES.filter((service) => service.id === selectedServiceId);

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-[#0B1E36] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-sm font-medium text-[#0EA5E9]">
            Services Overview · Didsbury &amp; Manchester
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl text-balance">
            Proposed Plumbing Service Categories
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Explore the proposed range of residential plumbing services structured for Victory
            Plumbing Services, covering everyday repairs through to bathroom plumbing installations.
          </p>
        </div>
      </section>

      {/* Transparent Verification Notice */}
      <section className="bg-[#F7F7F5] border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="font-semibold text-[#0B1E36]">
              Pending Business Confirmation:
            </strong>{' '}
            The seven categories below represent proposed residential plumbing services designed for
            this website concept. Exact service scope, pricing, and availability remain subject to
            confirmation by Victory Plumbing Services.
          </p>
        </div>
      </section>

      {/* Interactive Filter Tabs */}
      <section className="py-8 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter proposed service categories"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedServiceId === 'all'}
              onClick={() => setSelectedServiceId('all')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                selectedServiceId === 'all'
                  ? 'bg-[#0B1E36] text-white'
                  : 'bg-[#F7F7F5] text-slate-700 hover:bg-[#EFEFED] hover:text-[#0B1E36]'
              }`}
            >
              All 7 Categories
            </button>
            {PROPOSED_SERVICES.map((service) => {
              const isSelected = selectedServiceId === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedServiceId(service.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-[#F7F7F5] text-slate-700 hover:bg-[#EFEFED] hover:text-[#0B1E36]'
                  }`}
                >
                  {service.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Sections */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10 bg-white"
            >
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#0284C7] tabular-nums">
                    {service.number}. Proposed Service Category · Pending Verification
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E36]">
                    {service.title}
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">{service.description}</p>

                  <div className="pt-2">
                    <h3 className="font-display text-sm font-semibold text-[#0B1E36] mb-3">
                      Illustrative Scope Examples
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.typicalTasks.map((task) => (
                        <li
                          key={task}
                          className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', service.title)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Enquire About This Service</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B1E36] bg-[#F7F7F5] hover:bg-[#EFEFED] border border-slate-200 rounded-lg transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col">
                {service.image ? (
                  <figure className="flex-1 flex flex-col rounded-lg overflow-hidden border border-slate-200 bg-[#F7F7F5]">
                    <div className="flex-1 min-h-[220px] overflow-hidden">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="px-4 py-2.5 text-xs text-slate-500 bg-white border-t border-slate-200">
                      Illustrative photograph · Subject to replacement with company images
                    </figcaption>
                  </figure>
                ) : (
                  <div className="flex-1 rounded-lg border border-slate-200 bg-[#F7F7F5] p-6 sm:p-8 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="w-11 h-11 rounded-lg bg-[#0B1E36] text-[#0EA5E9] flex items-center justify-center">
                        <Wrench className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="font-display text-lg font-bold text-[#0B1E36]">
                        Direct Assessment in Didsbury &amp; South Manchester
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Because every property and pipework layout differs, direct telephone
                        discussion helps confirm suitability and next steps before work is arranged.
                      </p>
                    </div>
                    <div className="pt-6 mt-6 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between gap-4">
                      <span>{BUSINESS_INFO.area}, {BUSINESS_INFO.postcode}</span>
                      <span className="tabular-nums font-medium text-[#0B1E36]">
                        {BUSINESS_INFO.phoneDisplay}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <section className="py-14 lg:py-16 bg-[#0284C7] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
              Need Help With a Plumbing Issue in Didsbury or Manchester?
            </h2>
            <p className="text-sm sm:text-base text-sky-50 leading-relaxed">
              Call {BUSINESS_INFO.phoneDisplay} directly to confirm service scope and availability,
              or send an enquiry online.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#0B1E36] bg-white hover:bg-slate-100 rounded-lg transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#0B1E36] hover:bg-[#132D4E] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
