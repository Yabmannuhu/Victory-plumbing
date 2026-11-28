import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Phone, Send } from 'lucide-react';
import { BUSINESS_INFO, PROPOSED_SERVICES } from '../data/plumbingData';

interface QuickFormState {
  name: string;
  telephone: string;
  service: string;
  postcode: string;
}

interface QuickFormErrors {
  name?: string;
  telephone?: string;
}

export function QuickQuoteCard() {
  const [values, setValues] = useState<QuickFormState>({
    name: '',
    telephone: '',
    service: PROPOSED_SERVICES[0].title,
    postcode: '',
  });
  const [errors, setErrors] = useState<QuickFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: QuickFormErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }

    const cleanedPhone = values.telephone.replace(/[\s\-().]/g, '');
    if (!cleanedPhone || !/^\+?\d{7,15}$/.test(cleanedPhone)) {
      nextErrors.telephone = 'Please enter a valid telephone number.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="bg-white text-[#0B1E36] rounded-xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="bg-[#0284C7] px-6 py-4 text-white">
        <p className="font-display text-lg font-bold tracking-tight">Request Plumbing Service</p>
        <p className="text-xs text-sky-100 mt-0.5">
          Preview enquiry card · Backend connection required for live delivery
        </p>
      </div>

      <div className="p-6">
        {submitted ? (
          <div role="status" className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-display text-base font-bold text-[#0B1E36]">
                  Preview Validated
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  No backend is connected to this static site yet. For immediate service, please
                  call{' '}
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-semibold text-[#0284C7] hover:underline tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="bg-[#F7F7F5] border border-slate-200 rounded-lg p-3.5 text-xs space-y-1">
              <p>
                <span className="text-slate-500">Name:</span>{' '}
                <strong className="text-[#0B1E36]">{values.name}</strong>
              </p>
              <p>
                <span className="text-slate-500">Phone:</span>{' '}
                <strong className="text-[#0B1E36] tabular-nums">{values.telephone}</strong>
              </p>
              <p>
                <span className="text-slate-500">Category:</span>{' '}
                <strong className="text-[#0B1E36]">{values.service}</strong>
              </p>
              {values.postcode.trim() && (
                <p>
                  <span className="text-slate-500">Postcode:</span>{' '}
                  <strong className="text-[#0B1E36] uppercase">{values.postcode}</strong>
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setValues({
                    name: '',
                    telephone: '',
                    service: PROPOSED_SERVICES[0].title,
                    postcode: '',
                  });
                }}
                className="flex-1 py-2.5 px-4 text-xs font-semibold text-[#0B1E36] bg-[#F7F7F5] hover:bg-[#EFEFED] border border-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Reset Preview
              </button>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-semibold text-white bg-[#0B1E36] hover:bg-[#132D4E] rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#0EA5E9]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            <div>
              <label htmlFor="hero-name" className="block text-xs font-semibold text-[#0B1E36] mb-1">
                Your Name <span className="text-red-600">*</span>
              </label>
              <input
                id="hero-name"
                type="text"
                autoComplete="name"
                placeholder="Full name"
                value={values.name}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, name: e.target.value }));
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(errors.name)}
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0B1E36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 ${
                  errors.name ? 'border-red-600' : 'border-slate-300 focus:border-[#0284C7]'
                }`}
              />
              {errors.name && (
                <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="hero-phone"
                  className="block text-xs font-semibold text-[#0B1E36] mb-1"
                >
                  Telephone <span className="text-red-600">*</span>
                </label>
                <input
                  id="hero-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="07700 900123"
                  value={values.telephone}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, telephone: e.target.value }));
                    if (errors.telephone) setErrors((prev) => ({ ...prev, telephone: undefined }));
                  }}
                  aria-invalid={Boolean(errors.telephone)}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0B1E36] placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 ${
                    errors.telephone ? 'border-red-600' : 'border-slate-300 focus:border-[#0284C7]'
                  }`}
                />
                {errors.telephone && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.telephone}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="hero-postcode"
                  className="block text-xs font-semibold text-[#0B1E36] mb-1"
                >
                  Postcode (Optional)
                </label>
                <input
                  id="hero-postcode"
                  type="text"
                  autoComplete="postal-code"
                  placeholder="e.g. M20 2SD"
                  value={values.postcode}
                  onChange={(e) => setValues((prev) => ({ ...prev, postcode: e.target.value }))}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0B1E36] placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/30"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="hero-service"
                className="block text-xs font-semibold text-[#0B1E36] mb-1"
              >
                Service Needed (Proposed)
              </label>
              <select
                id="hero-service"
                value={values.service}
                onChange={(e) => setValues((prev) => ({ ...prev, service: e.target.value }))}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0B1E36] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/30"
              >
                {PROPOSED_SERVICES.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-[#0B1E36] hover:bg-[#132D4E] rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#0EA5E9]" aria-hidden="true" />
              <span>Preview Quote Request</span>
            </button>

            <p className="text-[11px] text-slate-500 text-center leading-snug">
              Static demo form · For immediate help call{' '}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-semibold text-[#0284C7] hover:underline tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
