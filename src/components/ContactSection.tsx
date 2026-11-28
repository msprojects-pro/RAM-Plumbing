import { useEffect, useState, FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/business';

interface ContactSectionProps {
  selectedService: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    selectedService || SERVICES[0].shortLabel
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmitted(false);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!/^[\d\s+()-]{7,20}$/.test(trimmedPhone)) {
      nextErrors.phone = 'Please enter a valid phone number so we can call you back.';
    }

    if (!service) {
      nextErrors.service = 'Please select the service you need.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="bg-[#F5F9FC] py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#0077C8] tracking-wide mb-2">
            Free Quotes &amp; 24/7 Call-outs
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1F33] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Get a Free Quote or Request a Call Back
          </h2>
          <p className="text-base sm:text-lg text-[#3D5266] leading-relaxed">
            Tell us what you need and we will call you back promptly. For urgent leaks or
            heating breakdowns, call us directly any time day or night.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Business details card */}
          <aside className="lg:col-span-5 bg-[#003366] text-white rounded-lg p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white mb-2">
                {BUSINESS_INFO.brandFull}
              </h3>
              <p className="text-sm text-[#B8D7EE] mb-8">
                {BUSINESS_INFO.sector}
              </p>

              <dl className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-white/10 text-[#F97316] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#9CD3F8] mb-0.5">
                      Phone (24/7 Emergency &amp; Quotes)
                    </dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-display text-xl font-bold text-white hover:text-[#F97316] transition-colors duration-150 tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-white/10 text-[#F97316] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-[#9CD3F8] mb-0.5">
                      Email
                    </dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.emailHref}
                        className="text-base font-medium text-white hover:text-[#F97316] transition-colors duration-150 break-all"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-white/10 text-[#F97316] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#9CD3F8] mb-0.5">
                      Service Area
                    </dt>
                    <dd className="text-base font-medium text-white">
                      {BUSINESS_INFO.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-white/10 text-[#F97316] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#9CD3F8] mb-0.5">
                      Opening Hours
                    </dt>
                    <dd className="text-base font-medium text-white">
                      {BUSINESS_INFO.availability}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <p className="text-sm text-[#D9E8F5]">
                Rated <strong className="text-[#F97316]">100% Recommend</strong> across 6
                client reviews for dependable workmanship and prompt call-outs.
              </p>
            </div>
          </aside>

          {/* Contact Form card */}
          <div className="lg:col-span-7 bg-white rounded-lg border border-[#D8E5F0] p-7 sm:p-9">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="h-full flex flex-col justify-center py-6"
              >
                <div className="w-12 h-12 rounded-md bg-[#EBF7EE] text-[#157347] flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0A1F33] mb-3">
                  Call Back Request Received
                </h3>
                <p className="text-base text-[#3D5266] leading-relaxed mb-6">
                  Thank you, <strong className="text-[#0A1F33]">{name}</strong>. We have
                  received your request regarding{' '}
                  <strong className="text-[#0A1F33]">{service}</strong> and will call you on{' '}
                  <strong className="text-[#0A1F33] tabular-nums">{phone}</strong> as soon as
                  possible.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#E8F0F7]">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#F97316] hover:bg-[#EA580C] text-[#0A1F33] font-display font-bold text-sm transition-colors duration-150 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Need Urgent Help? Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center px-4 py-3 min-h-[44px] rounded-md border border-[#DCE6F0] hover:bg-[#F5F9FC] text-[#003366] font-medium text-sm transition-colors duration-150 cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#0A1F33] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-md border text-[15px] text-[#0A1F33] placeholder:text-[#7A8E9F] bg-white focus:outline-none focus:ring-2 focus:ring-[#0077C8] ${
                        errors.name ? 'border-[#C92A2A]' : 'border-[#CBD8E4]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#C92A2A]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#0A1F33] mb-1.5"
                    >
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="e.g. 07375 946644"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-md border text-[15px] text-[#0A1F33] placeholder:text-[#7A8E9F] bg-white focus:outline-none focus:ring-2 focus:ring-[#0077C8] tabular-nums ${
                        errors.phone ? 'border-[#C92A2A]' : 'border-[#CBD8E4]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#C92A2A]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-semibold text-[#0A1F33] mb-1.5"
                  >
                    Service needed
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-[#CBD8E4] text-[15px] text-[#0A1F33] bg-white focus:outline-none focus:ring-2 focus:ring-[#0077C8]"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.shortLabel}>
                        {item.shortLabel}
                      </option>
                    ))}
                    <option value="Commercial Plumbing & Heating">
                      Commercial Plumbing &amp; Heating
                    </option>
                    <option value="Other Plumbing / Heating Enquiry">
                      Other Plumbing / Heating Enquiry
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#0A1F33] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe the job, your postcode or area (e.g. Newtownabbey / Belfast), and preferred callback time..."
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#CBD8E4] text-[15px] text-[#0A1F33] placeholder:text-[#7A8E9F] bg-white focus:outline-none focus:ring-2 focus:ring-[#0077C8] resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-md bg-[#F97316] hover:bg-[#EA580C] text-[#0A1F33] font-display font-bold text-base transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366]"
                  >
                    <span>Request a Call Back</span>
                  </button>

                  <p className="text-xs text-[#5A7188]">
                    Prefer to email?{' '}
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="text-[#0077C8] font-medium hover:underline"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
