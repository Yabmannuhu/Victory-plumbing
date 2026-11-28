import { Phone, FileText } from 'lucide-react';
import type { PageId } from '../data/plumbingData';
import { BUSINESS_INFO } from '../data/plumbingData';

interface MobileStickyBarProps {
  onNavigate: (page: PageId) => void;
}

export function MobileStickyBar({ onNavigate }: MobileStickyBarProps) {
  return (
    <div
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-12 bg-[#0B1E36] border-t border-white/15 grid grid-cols-2 shadow-lg"
    >
      <a
        href={BUSINESS_INFO.phoneHref}
        className="flex items-center justify-center gap-2 text-xs font-semibold text-white hover:bg-[#132D4E] transition-colors border-r border-white/15 whitespace-nowrap px-2"
      >
        <Phone className="w-3.5 h-3.5 text-[#0EA5E9] shrink-0" aria-hidden="true" />
        <span>Call Now</span>
      </a>
      <button
        type="button"
        onClick={() => onNavigate('contact')}
        className="flex items-center justify-center gap-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] transition-colors whitespace-nowrap px-2 cursor-pointer"
      >
        <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Request Quote</span>
      </button>
    </div>
  );
}
