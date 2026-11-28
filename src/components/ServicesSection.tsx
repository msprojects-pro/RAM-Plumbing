import {
  ArrowUpRight,
  Bath,
  Droplets,
  Flame,
  Gauge,
  Phone,
  Siren,
  Thermometer,
  Wrench,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES, ServiceItem } from '../data/business';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (serviceLabel: string) => void;
}

function getServiceIcon(id: string) {
  switch (id) {
    case 'emergency-plumbing':
      return Siren;
    case 'boiler-installation-repairs':
      return Flame;
    case 'bathroom-installations':
      return Bath;
    case 'heating-systems-radiators':
      return Thermometer;
    case 'power-flushing':
      return Gauge;
    case 'taps-showers-repairs':
    default:
      return Droplets;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const emergencyService = SERVICES[0];
  const boilerService = SERVICES[1];
  const bathroomService = SERVICES[2];
  const heatingService = SERVICES[3];
  const powerFlushService = SERVICES[4];
  const tapsService = SERVICES[5];

  const handleRequestQuote = (service: ServiceItem) => {
    onSelectService(service.shortLabel);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="bg-[#F5F9FC] py-16 sm:py-24 border-b border-[#DCE6F0]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#0077C8] tracking-wide mb-2">
            Domestic &amp; Commercial Plumbing &amp; Heating
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1F33] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Our Services
          </h2>
          <p className="text-base sm:text-lg text-[#3D5266] leading-relaxed">
            From urgent 24/7 leak repairs to full oil-fired boiler installations and bespoke
            bathrooms across Newtownabbey, Belfast, and surrounding areas.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 01. 24/7 Emergency Plumbing — Wide Navy Marquee Card */}
          <article
            id="emergency"
            className="md:col-span-2 lg:col-span-2 bg-[#003366] text-white rounded-lg p-7 sm:p-9 flex flex-col justify-between border border-[#00284D] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="w-12 h-12 rounded-md bg-[#F97316] text-[#0A1F33] flex items-center justify-center shrink-0">
                  <Siren className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="font-display text-sm font-semibold text-[#9CD3F8] tabular-nums">
                  {emergencyService.number}. Emergency Dispatch
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
                {emergencyService.title}
              </h3>

              <p className="text-base text-[#D9E8F5] leading-relaxed max-w-xl mb-6">
                {emergencyService.summary}
              </p>

              <p className="text-sm text-[#9CD3F8] mb-8">
                {emergencyService.highlights.join(' · ')}
              </p>
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#F97316] hover:bg-[#EA580C] text-[#0A1F33] font-display font-bold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleRequestQuote(emergencyService)}
                  className="inline-flex items-center gap-1.5 px-4 py-3 min-h-[44px] rounded-md border border-white/30 hover:bg-white/10 text-white font-medium text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >
                  <span>Request Call Back</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* 02. Boiler Installation & Repairs */}
          <ServicePhotoCard
            service={boilerService}
            onRequestQuote={handleRequestQuote}
          />

          {/* 03. Bathroom Installations */}
          <ServicePhotoCard
            service={bathroomService}
            onRequestQuote={handleRequestQuote}
          />

          {/* 04. Heating Systems & Radiators */}
          <ServicePhotoCard
            service={heatingService}
            onRequestQuote={handleRequestQuote}
          />

          {/* 05. Power Flushing */}
          <article className="md:col-span-1 lg:col-span-1 bg-white rounded-lg border border-[#D8E5F0] p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0077C8]">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-11 h-11 rounded-md bg-[#F5F9FC] border border-[#DCE6F0] text-[#0077C8] flex items-center justify-center shrink-0">
                  <Gauge className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-display text-sm font-semibold text-[#5A7188] tabular-nums">
                  {powerFlushService.number}. System Care
                </span>
              </div>

              <h3 className="font-display text-xl font-bold tracking-tight text-[#0A1F33] mb-3">
                {powerFlushService.title}
              </h3>

              <p className="text-[15px] text-[#3D5266] leading-relaxed mb-6">
                {powerFlushService.summary}
              </p>

              <ul className="space-y-2.5 text-sm text-[#0A1F33] mb-6">
                {powerFlushService.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Wrench className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[#E8F0F7]">
              <button
                type="button"
                onClick={() => handleRequestQuote(powerFlushService)}
                className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#0077C8] hover:text-[#F97316] transition-colors duration-150 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077C8]"
              >
                <span>Get a quote for {powerFlushService.title}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 06. Taps, Showers & General Repairs — Full-width horizontal architectural card */}
          <article className="md:col-span-2 lg:col-span-3 bg-white rounded-lg border border-[#D8E5F0] p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-all duration-200 hover:border-[#0077C8]">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-md bg-[#F5F9FC] border border-[#DCE6F0] text-[#F97316] flex items-center justify-center shrink-0">
                  <Droplets className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-display text-sm font-semibold text-[#5A7188] tabular-nums">
                  {tapsService.number}. Everyday Maintenance
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0A1F33] mb-2">
                {tapsService.title}
              </h3>

              <p className="text-[15px] text-[#3D5266] leading-relaxed mb-4 lg:mb-0">
                {tapsService.summary}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 shrink-0">
              <p className="text-sm font-medium text-[#003366]">
                {tapsService.highlights.join(' · ')}
              </p>
              <button
                type="button"
                onClick={() => handleRequestQuote(tapsService)}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md bg-[#0077C8] hover:bg-[#003366] text-white font-display font-semibold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <span>Request Repair or Quote</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

interface ServicePhotoCardProps {
  service: ServiceItem;
  onRequestQuote: (service: ServiceItem) => void;
}

function ServicePhotoCard({ service, onRequestQuote }: ServicePhotoCardProps) {
  const Icon = getServiceIcon(service.id);

  return (
    <article className="bg-white rounded-lg border border-[#D8E5F0] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0077C8]">
      <div>
        {service.image && (
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8F0F7]">
            <ResilientImage
              src={service.image}
              alt={service.imageAlt || service.title}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              fallbackTitle={service.title}
            />
          </div>
        )}

        <div className="p-6 pb-4">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="w-10 h-10 rounded-md bg-[#F5F9FC] border border-[#DCE6F0] text-[#0077C8] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="font-display text-sm font-semibold text-[#5A7188] tabular-nums">
              {service.number}.
            </span>
          </div>

          <h3 className="font-display text-xl font-bold tracking-tight text-[#0A1F33] mb-2">
            {service.title}
          </h3>

          <p className="text-[15px] text-[#3D5266] leading-relaxed mb-4">
            {service.summary}
          </p>

          <p className="text-xs font-medium text-[#5A7188]">
            {service.highlights.join(' · ')}
          </p>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-[#E8F0F7]">
        <button
          type="button"
          onClick={() => onRequestQuote(service)}
          className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#0077C8] hover:text-[#F97316] transition-colors duration-150 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077C8]"
        >
          <span>Request Quote</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
