import { useState } from 'react';
import { Info, X, ArrowRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem, type PageId } from '../data/plumbingData';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface OurWorkPageProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

const CATEGORIES: ('All' | GalleryItem['category'])[] = [
  'All',
  'Bathrooms & Showers',
  'Taps & Basins',
  'Pipework & Systems',
];

export function OurWorkPage({ onNavigate }: OurWorkPageProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryItem['category']>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0B1E36] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-sm font-medium text-[#0EA5E9]">
            Portfolio Layout · Illustrative Examples
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl text-balance">
            Our Work &amp; Installation Showcase
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Demonstrating how completed bathroom, tapware, and pipework projects can be presented
            to local Didsbury and Manchester homeowners.
          </p>
        </div>
      </section>

      {/* Clear Disclosure Banner */}
      <section className="bg-[#F7F7F5] border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="font-semibold text-[#0B1E36]">
              Demonstration Content Notice:
            </strong>{' '}
            All photography shown on this page is illustrative concept imagery included to showcase
            the gallery layout. These sample images will be replaced with verified photographs from
            Victory Plumbing Services prior to launch.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Filter gallery items" className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0B1E36] text-white'
                      : 'bg-[#F7F7F5] text-slate-700 hover:bg-[#EFEFED] hover:text-[#0B1E36]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 tabular-nums">
            Showing {filteredItems.length} illustrative{' '}
            {filteredItems.length === 1 ? 'example' : 'examples'}
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col justify-between hover:border-[#0284C7]/60 transition-colors"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`Inspect ${item.title}`}
                    className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100 block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0284C7]"
                  >
                    <ImageWithFallback
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-[#0B1E36]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="p-6 space-y-2">
                    <p className="text-xs text-slate-500">
                      {item.category} · {item.locationLabel}
                    </p>
                    <h2 className="font-display text-lg font-bold text-[#0B1E36]">{item.title}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="text-xs font-semibold text-[#0B1E36] hover:text-[#0284C7] transition-colors cursor-pointer"
                  >
                    Inspect Image
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors cursor-pointer"
                  >
                    <span>Request Similar Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#071426]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-xl max-w-3xl w-full overflow-hidden border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">
                  {selectedItem.category} · {selectedItem.locationLabel}
                </p>
                <h3 id="lightbox-title" className="font-display text-lg font-bold text-[#0B1E36]">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close preview"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-[#0B1E36] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
              <ImageWithFallback
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F7F7F5]">
              <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                {selectedItem.summary} (Illustrative concept imagery pending company photographs.)
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedItem(null);
                  onNavigate('contact');
                }}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request a Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
