import { useEffect, useState, type FormEvent } from 'react';
import {
  Phone,
  MapPin,
  Navigation,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  Info,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, PROPOSED_SERVICES } from '../data/plumbingData';

interface ContactPageProps {
  preselectedService?: string;
}

interface FormState {
  name: string;
  email: string;
  telephone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  telephone?: string;
  service?: string;
  message?: string;
}

export function ContactPage({ preselectedService = '' }: ContactPageProps) {
  const [formState, setFormState] = useState<FormState>({
    name: '',
    email: '',
    telephone: '',
    service: preselectedService || PROPOSED_SERVICES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormState((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const cleanedPhone = values.telephone.replace(/[\s\-().]/g, '');
    if (!cleanedPhone || !/^\+?\d{7,15}$/.test(cleanedPhone)) {
      nextErrors.telephone = 'Please enter a valid UK or international telephone number.';
    }

    if (!values.service.trim()) {
      nextErrors.service = 'Please select the plumbing service required.';
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief description of your enquiry (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(formState);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedPayload(formState);
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setErrors({});
    setFormState({
      name: '',
      email: '',
      telephone: '',
      service: preselectedService || PROPOSED_SERVICES[0].title,
      message: '',
    });
  };

  const mapEmbedSrc = `https://maps.google.com/maps?q=${BUSINESS_INFO.coordinates.lat},${BUSINESS_INFO.coordinates.lng}&z=15&output=embed`;

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-[#0B1E36] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-sm font-medium text-[#0EA5E9]">
            Contact &amp; Quote Requests · {BUSINESS_INFO.area}, {BUSINESS_INFO.city}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl text-balance">
            Get in Touch with Victory Plumbing Services
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Call directly on {BUSINESS_INFO.phoneDisplay} for immediate conversation, or review the
            validated quote enquiry form layout below.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Direct Business Info + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-slate-200 rounded-xl p-6 sm:p-7 bg-[#F7F7F5] space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#0284C7]">Direct Telephone</p>
                <h2 className="font-display text-2xl font-bold text-[#0B1E36]">
                  Speak With Us Directly
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Telephone contact is active immediately for enquiries in Didsbury and Manchester.
                </p>
              </div>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center justify-center gap-2.5 w-full py-3.5 px-5 text-base font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <div className="pt-5 border-t border-slate-200 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0B1E36]">
                      Business Address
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

                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1E36] hover:text-[#0284C7] transition-colors pt-1"
                >
                  <Navigation className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                  <span>Open Directions in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-100 h-72">
              <iframe
                title="Google Maps location for Victory Plumbing Services, Didsbury"
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* Right Column: Validated Quote Form */}
          <div className="lg:col-span-7">
            <div className="border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10 bg-white space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#0284C7]">Quote &amp; Enquiry Form</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E36]">
                  Request a Plumbing Quotation
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Complete the fields below to preview how customer enquiries are validated and
                  formatted for Victory Plumbing Services.
                </p>
              </div>

              {/* Mandatory Static-Site Disclosure */}
              <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F7F7F5] border border-slate-200">
                <Info className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="font-semibold text-[#0B1E36]">
                    Frontend Concept Notice:
                  </strong>{' '}
                  This is a static frontend website concept. A backend endpoint or form-handling
                  service (such as Formspree or an email server) must be connected before live
                  customer submissions can be delivered. For immediate enquiries, please call{' '}
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-semibold text-[#0284C7] hover:underline tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  .
                </p>
              </div>

              {submittedPayload ? (
                <div
                  role="status"
                  className="p-6 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-bold text-[#0B1E36]">
                        Form Validation Passed (Preview Only)
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        Your enquiry details passed validation, but{' '}
                        <strong className="font-semibold">
                          have not been transmitted to a live inbox
                        </strong>{' '}
                        because no form backend is connected in this concept build. Please call{' '}
                        <a
                          href={BUSINESS_INFO.phoneHref}
                          className="font-semibold text-[#0284C7] hover:underline tabular-nums"
                        >
                          {BUSINESS_INFO.phoneDisplay}
                        </a>{' '}
                        to reach Victory Plumbing Services directly.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white border border-emerald-200/80 rounded-lg p-4">
                    <div>
                      <dt className="text-slate-500">Name</dt>
                      <dd className="font-semibold text-[#0B1E36] mt-0.5">
                        {submittedPayload.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Telephone</dt>
                      <dd className="font-semibold text-[#0B1E36] mt-0.5 tabular-nums">
                        {submittedPayload.telephone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Email</dt>
                      <dd className="font-semibold text-[#0B1E36] mt-0.5">
                        {submittedPayload.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Service Required</dt>
                      <dd className="font-semibold text-[#0B1E36] mt-0.5">
                        {submittedPayload.service}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-slate-500">Message</dt>
                      <dd className="text-slate-700 mt-0.5">{submittedPayload.message}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2 text-sm font-semibold text-[#0B1E36] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                    >
                      Test Another Enquiry
                    </button>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0B1E36] hover:bg-[#132D4E] rounded-lg transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#0EA5E9]" aria-hidden="true" />
                      <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#0B1E36]"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formState.name}
                        onChange={(e) => {
                          setFormState((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        placeholder="e.g. Sarah Thompson"
                        className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-white text-[#0B1E36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 ${
                          errors.name
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0284C7]'
                        }`}
                      />
                      {errors.name && (
                        <p id="error-name" className="flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Telephone */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#0B1E36]"
                      >
                        Telephone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="telephone"
                        type="tel"
                        autoComplete="tel"
                        value={formState.telephone}
                        onChange={(e) => {
                          setFormState((prev) => ({ ...prev, telephone: e.target.value }));
                          if (errors.telephone) {
                            setErrors((prev) => ({ ...prev, telephone: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.telephone)}
                        aria-describedby={errors.telephone ? 'error-telephone' : undefined}
                        placeholder="e.g. 07700 900123"
                        className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-white text-[#0B1E36] placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 ${
                          errors.telephone
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0284C7]'
                        }`}
                      />
                      {errors.telephone && (
                        <p
                          id="error-telephone"
                          className="flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.telephone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#0B1E36]"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="name@example.co.uk"
                      className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-white text-[#0B1E36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 ${
                        errors.email
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#0284C7]'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Service Required */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-semibold text-[#0B1E36]"
                    >
                      Service Required (Proposed Categories) <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formState.service}
                      onChange={(e) => {
                        setFormState((prev) => ({ ...prev, service: e.target.value }));
                        if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                      }}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-white text-[#0B1E36] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 ${
                        errors.service
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#0284C7]'
                      }`}
                    >
                      {PROPOSED_SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="Other / General Plumbing Enquiry">
                        Other / General Plumbing Enquiry
                      </option>
                    </select>
                    {errors.service && (
                      <p
                        id="error-service"
                        className="flex items-center gap-1.5 text-xs text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#0B1E36]"
                    >
                      Project or Issue Details <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => {
                        setFormState((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      placeholder="Briefly describe the plumbing issue, property location in Didsbury or Manchester, and preferred callback times..."
                      className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-white text-[#0B1E36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 ${
                        errors.message
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#0284C7]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="error-message"
                        className="flex items-center gap-1.5 text-xs text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Validate &amp; Preview Enquiry</span>
                    </button>
                    <span className="text-xs text-slate-500">
                      Backend connection required for live delivery
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
