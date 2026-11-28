import {
  Phone,
  ArrowRight,
  MapPin,
  CheckCircle2,
  Wrench,
  Droplets,
  ShieldCheck,
  MessageSquare,
  Bath,
  Hammer,
  Search,
  Home,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  HERO_IMAGE,
  PROPOSED_SERVICES,
  GALLERY_ITEMS,
  FAQ_ITEMS,
  type PageId,
} from '../data/plumbingData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FaqAccordion } from '../components/FaqAccordion';
import { LocationSection } from '../components/LocationSection';
import { QuickQuoteCard } from '../components/QuickQuoteCard';

interface HomePageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

const VALUE_PILLARS = [
  {
    icon: MapPin,
    title: 'Local Didsbury Specialist Base',
    description:
      "Based at Flat 10, St James's Court in Didsbury (M20 2SD) for straightforward South Manchester access.",
  },
  {
    icon: Phone,
    title: 'Direct Telephone Response',
    description:
      'Speak directly on +44 7553 345752 to discuss your plumbing issue without call-centre delays.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear Upfront Scope',
    description:
      'Every repair or installation quotation is discussed clearly with homeowners before work proceeds.',
  },
  {
    icon: Home,
    title: 'Respectful Residential Care',
    description:
      'Clean, tidy pipework and careful workmanship tailored for lived-in homes and rental properties.',
  },
];

const SERVICE_ICONS = [Wrench, Search, Droplets, Bath, Hammer, CheckCircle2, MessageSquare];

const DIDSBURY_NEIGHBOURHOODS = [
  'Didsbury Village',
  'West Didsbury',
  'East Didsbury',
  'Withington',
  'Chorlton',
  'Burnage',
];

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredServices = PROPOSED_SERVICES.filter((s) => s.image).slice(0, 3);
  const previewGallery = GALLERY_ITEMS.slice(0, 3);

  return (
    <div>
      {/* 1. TRADE-SPECIALIST HERO SPLIT WITH INLINE QUOTE CARD */}
      <section className="relative bg-[#0B1E36] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071426]/95 via-[#0B1E36]/88 to-[#0B1E36]/75"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Geographic Authority & Direct Call CTA */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-semibold text-[#0EA5E9] tracking-wide">
                {BUSINESS_INFO.name} · {BUSINESS_INFO.area}, {BUSINESS_INFO.city} ({BUSINESS_INFO.postcode})
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.1] text-white text-balance">
                Reliable Plumbing Services in Didsbury &amp; Manchester
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                Professional plumbing solutions for your home and property. Get in touch with
                Victory Plumbing Services to discuss your plumbing requirements.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-sm text-slate-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0EA5E9] shrink-0" aria-hidden="true" />
                  <span>Didsbury M20 Base</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0EA5E9] shrink-0" aria-hidden="true" />
                  <span>Direct Local Contact</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0EA5E9] shrink-0" aria-hidden="true" />
                  <span>Clear Quotations</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-[#0284C7] hover:bg-[#0EA5E9] rounded-lg transition-colors duration-150 whitespace-nowrap tabular-nums shadow-sm"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Now: {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-sm rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>View Proposed Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Column: Immediate Service Request Card */}
            <div className="lg:col-span-5">
              <QuickQuoteCard />
            </div>
          </div>
        </div>
      </section>

      {/* 2. LOCAL AREA & CONTACT ACTION BAR (Trade-Style Conversion Strip) */}
      <section className="bg-[#071426] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-300">
            <span className="font-semibold text-white">Local Coverage Focus:</span>
            {DIDSBURY_NEIGHBOURHOODS.map((area, index) => (
              <span key={area} className="inline-flex items-center gap-4">
                <span>{area}</span>
                {index < DIDSBURY_NEIGHBOURHOODS.length - 1 && (
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0EA5E9] hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
          >
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>St James&apos;s Court, M20 2SD</span>
          </a>
        </div>
      </section>

      {/* 3. PROPOSED PLUMBING SERVICES GRID */}
      <section aria-labelledby="services-overview-heading" className="py-16 lg:py-24 bg-[#F7F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#0284C7]">
                Proposed Service Categories · Pending Business Confirmation
              </p>
              <h2
                id="services-overview-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E36] text-balance"
              >
                Complete Residential Plumbing Support
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1E36] hover:bg-[#132D4E] rounded-lg transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
            >
              <span>All 7 Proposed Categories</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROPOSED_SERVICES.map((service, index) => {
              const IconComponent = SERVICE_ICONS[index % SERVICE_ICONS.length];
              return (
                <article
                  key={service.id}
                  className={`group flex flex-col justify-between p-6 sm:p-7 rounded-xl border border-slate-200 bg-white hover:border-[#0284C7] transition-colors duration-150 ${
                    index === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-11 h-11 rounded-lg bg-[#0B1E36] text-[#0EA5E9] flex items-center justify-center group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                        <IconComponent className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-display text-xs font-semibold text-slate-500 tabular-nums">
                        {service.number} · Proposed Category
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#0B1E36] group-hover:text-[#0284C7] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                      {service.shortSummary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('contact', service.title)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors cursor-pointer"
                    >
                      <span>Request Service</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="text-xs font-medium text-slate-500 hover:text-[#0B1E36] transition-colors cursor-pointer"
                    >
                      Scope Details
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE VICTORY PLUMBING SERVICES (Navy High-Contrast Feature Block) */}
      <section aria-labelledby="why-choose-heading" className="py-16 lg:py-24 bg-[#0B1E36] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <figure className="flex-1 flex flex-col rounded-xl overflow-hidden border border-white/15 bg-[#132D4E]">
                <div className="flex-1 min-h-[280px] overflow-hidden">
                  <ImageWithFallback
                    src="/src/assets/images/service_pipework_engineering_1795882476101.jpg"
                    alt="Illustrative precision copper pipework and isolation valve installation"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-xs text-slate-300 border-t border-white/10">
                  Illustrative craftsmanship imagery · Pending company project photographs
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#0EA5E9]">
                  Why Victory Plumbing Services
                </p>
                <h2
                  id="why-choose-heading"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance"
                >
                  Dependable Local Service Built on Clear Communication
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  Designed around what Didsbury homeowners value most: reaching a local business
                  directly, agreeing clear work scope upfront, and receiving careful domestic
                  workmanship.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {VALUE_PILLARS.map((pillar) => {
                  const IconComponent = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="bg-[#132D4E] border border-white/10 rounded-xl p-5 space-y-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#0284C7] text-white flex items-center justify-center">
                        <IconComponent className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-base font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{pillar.description}</p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#0B1E36] bg-white hover:bg-slate-100 rounded-lg transition-colors tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>About &amp; Profile Placeholders</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PLUMBING SERVICES SPOTLIGHT */}
      <section aria-labelledby="featured-services-heading" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#0284C7]">Featured Spotlights</p>
              <h2
                id="featured-services-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E36] text-balance"
              >
                Everyday Repairs &amp; Bathroom Plumbing
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
            >
              <span>Full Services Breakdown</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <article
                key={service.id}
                className="border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col hover:border-[#0284C7] transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  {service.image && (
                    <ImageWithFallback
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                    />
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-slate-500 tabular-nums">
                      {service.number} · Proposed Service · Illustrative Visual
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#0B1E36]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{service.shortSummary}</p>
                    <ul className="space-y-2 pt-1">
                      {service.typicalTasks.slice(0, 2).map((task) => (
                        <li
                          key={task}
                          className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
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

                  <button
                    type="button"
                    onClick={() => onNavigate('contact', service.title)}
                    className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0B1E36] hover:bg-[#0284C7] rounded-lg transition-colors cursor-pointer"
                  >
                    Enquire About {service.title}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ILLUSTRATIVE PROJECT GALLERY PREVIEW */}
      <section
        aria-labelledby="gallery-preview-heading"
        className="py-16 lg:py-24 bg-[#F7F7F5] border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#0284C7]">
                Illustrative Portfolio Preview · Concept Demonstration
              </p>
              <h2
                id="gallery-preview-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E36] text-balance"
              >
                Example Installations &amp; Finish Quality
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Sample imagery below demonstrates how completed Victory Plumbing Services work can
                be displayed once verified company photographs are provided.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('our-work')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1E36] bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
            >
              <span>View Our Work Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewGallery.map((item) => (
              <figure
                key={item.id}
                onClick={() => onNavigate('our-work')}
                className="group rounded-xl overflow-hidden border border-slate-200 bg-white cursor-pointer hover:border-[#0284C7] transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <figcaption className="p-5 space-y-1.5">
                  <p className="text-xs text-slate-500">
                    {item.category} · Illustrative Sample
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0B1E36] group-hover:text-[#0284C7] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SERVICE LOCATION SECTION */}
      <LocationSection onRequestQuote={() => onNavigate('contact')} />

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section aria-labelledby="faq-heading" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm font-semibold text-[#0284C7]">Frequently Asked Questions</p>
              <h2
                id="faq-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E36] text-balance"
              >
                Common Enquiries &amp; Proposal Clarity
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Have a plumbing question for a property in Didsbury or Manchester? Call directly or
                request a quote online.
              </p>
              <div className="pt-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CONVERSION CALL-TO-ACTION */}
      <section className="py-16 lg:py-20 bg-[#0284C7] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-semibold text-sky-100">
              {BUSINESS_INFO.name} · Didsbury, Manchester ({BUSINESS_INFO.postcode})
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Need a Plumber in Didsbury or South Manchester?
            </h2>
            <p className="text-sm sm:text-base text-sky-50 leading-relaxed">
              Call {BUSINESS_INFO.phoneDisplay} directly or send an online quotation enquiry to
              discuss your plumbing requirements.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#0B1E36] bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#0B1E36] hover:bg-[#132D4E] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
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
