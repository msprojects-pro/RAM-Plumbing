import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1F33] text-white border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold tracking-tight text-white mb-2">
              {BUSINESS_INFO.brandFull}
            </p>
            <p className="text-sm text-[#B8D7EE] leading-relaxed max-w-sm">
              {BUSINESS_INFO.sector}. {BUSINESS_INFO.availability}.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm text-[#D9E8F5]">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex items-center gap-2.5 hover:text-[#F97316] transition-colors duration-150 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_INFO.emailHref}
              className="flex items-center gap-2.5 hover:text-[#F97316] transition-colors duration-150 break-all"
            >
              <Mail className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.email}</span>
            </a>
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.location}</span>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="md:col-span-3 flex flex-col space-y-2 text-sm text-[#D9E8F5]"
          >
            <a href="#services" className="hover:text-[#F97316] transition-colors duration-150">
              Services
            </a>
            <a href="#about" className="hover:text-[#F97316] transition-colors duration-150">
              About Us
            </a>
            <a href="#emergency" className="hover:text-[#F97316] transition-colors duration-150">
              24/7 Emergency Call-outs
            </a>
            <a href="#contact" className="hover:text-[#F97316] transition-colors duration-150">
              Request a Quote
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#9CD3F8]">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.brandFull}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.ratingSummary}</p>
        </div>
      </div>
    </footer>
  );
}
